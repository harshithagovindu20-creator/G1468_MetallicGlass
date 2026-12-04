
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import joblib
import pandas as pd
import numpy as np
from pathlib import Path

# =====================================================
# 1. APPLICATION
# =====================================================

app = FastAPI(
    title="ML Metallic Glass Prediction API",
    description="Predict Tg, Tx, Tl and Dmax from alloy composition",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =====================================================
# 2. MODEL PATHS
# =====================================================

BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"

# =====================================================
# 3. LOAD ALL MODELS
# =====================================================

try:
    dmax_model = joblib.load(MODEL_DIR / "best_model.pkl")
    dmax_scaler = joblib.load(MODEL_DIR / "scaler.pkl")
    dmax_features = joblib.load(MODEL_DIR / "features.pkl")

    Tg_model = joblib.load(MODEL_DIR / "best_Tg_model.pkl")
    Tx_model = joblib.load(MODEL_DIR / "best_Tx_model.pkl")
    Tl_model = joblib.load(MODEL_DIR / "best_Tl_model.pkl")

    print("ALL SIX MODEL FILES LOADED SUCCESSFULLY")

except Exception as e:
    raise RuntimeError(f"Model loading failed: {e}")

# =====================================================
# 4. INPUT DATA
# =====================================================

class AlloyInput(BaseModel):

    Zr_at_percent: float = Field(ge=0, le=100)
    Cu_at_percent: float = Field(ge=0, le=100)
    Ni_at_percent: float = Field(ge=0, le=100)
    Al_at_percent: float = Field(ge=0, le=100)


# =====================================================
# 5. HEALTH CHECK
# =====================================================

@app.get("/")
def home():
    return {
        "message": "ML Metallic Glass Prediction API is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "models_loaded": True,
        "models": [
            "Tg",
            "Tx",
            "Tl",
            "Dmax"
        ]
    }


# =====================================================
# 6. PREDICTION ENDPOINT
# =====================================================

@app.post("/predict")
def predict(data: AlloyInput):

    try:

        # Read composition
        Zr = data.Zr_at_percent
        Cu = data.Cu_at_percent
        Ni = data.Ni_at_percent
        Al = data.Al_at_percent

        # Validate composition total
        total = Zr + Cu + Ni + Al

        if not np.isclose(total, 100.0, atol=0.01):
            raise HTTPException(
                status_code=400,
                detail=f"Total composition must be 100%. Current total: {total}"
            )

        # Ratios require non-zero denominators
        if Zr <= 0 or Cu <= 0:
            raise HTTPException(
                status_code=400,
                detail="Zr and Cu must be greater than zero for Dmax prediction."
            )

        # Composition input for thermal models
        X_thermal = pd.DataFrame([{
            "Zr_at_percent": Zr,
            "Cu_at_percent": Cu,
            "Ni_at_percent": Ni,
            "Al_at_percent": Al
        }])

        # Predict thermal properties
        Tg = float(Tg_model.predict(X_thermal)[0])
        Tx = float(Tx_model.predict(X_thermal)[0])
        Tl = float(Tl_model.predict(X_thermal)[0])

        # =================================================
        # 7. ENGINEERED FEATURES FOR DMAX
        # =================================================

        features = {
            "Zr_at_percent": Zr,
            "Cu_at_percent": Cu,
            "Ni_at_percent": Ni,
            "Al_at_percent": Al,

            "Tg": Tg,
            "Tx": Tx,
            "Tl": Tl,

            "Trg": Tg / Tl,
            "Delta_Tx": Tx - Tg,
            "Gamma": Tx / (Tg + Tl),

            "Zr_Cu_ratio": Zr / Cu,
            "Al_Zr_ratio": Al / Zr,

            "Zr_plus_Al": Zr + Al,
            "Cu_plus_Ni": Cu + Ni
        }

        # Maintain original trained feature order
        X_dmax = pd.DataFrame(
            [[features[name] for name in dmax_features]],
            columns=dmax_features
        )

        # Apply original Dmax scaler
        X_scaled = dmax_scaler.transform(X_dmax)

        # Predict Dmax
        Dmax = float(dmax_model.predict(X_scaled)[0])

        # =================================================
        # 8. FINAL RESPONSE
        # =================================================

        return {
            "status": "success",

            "composition": {
                "Zr_at_percent": Zr,
                "Cu_at_percent": Cu,
                "Ni_at_percent": Ni,
                "Al_at_percent": Al,
                "total": total
            },

            "Tg": round(Tg, 3),
            "Tx": round(Tx, 3),
            "Tl": round(Tl, 3),
            "Dmax": round(Dmax, 3),

            "message": "All four properties predicted successfully"
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction error: {str(e)}"
        )
