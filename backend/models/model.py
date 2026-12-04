import os
import joblib

# =====================================
# MODEL DIRECTORY
# =====================================

MODEL_DIR = os.path.dirname(os.path.abspath(__file__))

# =====================================
# MODEL FILE PATHS
# =====================================

MODEL_PATH = os.path.join(MODEL_DIR, "best_model.pkl")
SCALER_PATH = os.path.join(MODEL_DIR, "scaler.pkl")
FEATURES_PATH = os.path.join(MODEL_DIR, "features.pkl")

# =====================================
# GLOBAL VARIABLES
# =====================================

model = None
scaler = None
features = None


# =====================================
# LOAD MODELS
# =====================================

def load_models():
    global model, scaler, features

    if not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(f"Model not found: {MODEL_PATH}")

    if not os.path.exists(SCALER_PATH):
        raise FileNotFoundError(f"Scaler not found: {SCALER_PATH}")

    if not os.path.exists(FEATURES_PATH):
        raise FileNotFoundError(f"Features not found: {FEATURES_PATH}")

    model = joblib.load(MODEL_PATH)
    scaler = joblib.load(SCALER_PATH)
    features = joblib.load(FEATURES_PATH)

    print("ML model loaded successfully!")
    print("Scaler loaded successfully!")
    print("Features loaded successfully!")

    print("Number of features:", len(features))


# =====================================
# PREDICTION FUNCTION
# =====================================

def predict(input_data):

    if model is None or scaler is None or features is None:
        raise RuntimeError("Models are not loaded. Call load_models() first.")

    if len(input_data) != len(features):
        raise ValueError(
            f"Expected {len(features)} features, "
            f"but received {len(input_data)}."
        )

    scaled_data = scaler.transform([input_data])

    prediction = model.predict(scaled_data)

    return prediction.tolist()