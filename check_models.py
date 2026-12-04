import os
import joblib

# Backend directory
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Models directory
MODEL_DIR = os.path.join(BASE_DIR, "models")

# File paths
MODEL_PATH = os.path.join(MODEL_DIR, "best_model.pkl")
FEATURES_PATH = os.path.join(MODEL_DIR, "features.pkl")
SCALER_PATH = os.path.join(MODEL_DIR, "scaler.pkl")

# Check files
for path in [MODEL_PATH, FEATURES_PATH, SCALER_PATH]:
    if not os.path.exists(path):
        raise FileNotFoundError(f"File not found: {path}")

# Load files
model = joblib.load(MODEL_PATH)
features = joblib.load(FEATURES_PATH)
scaler = joblib.load(SCALER_PATH)

# Display information
print("\n========== MODEL INFORMATION ==========")

print("\nMODEL LOADED SUCCESSFULLY")
print("Model type:", type(model))

print("\nSCALER LOADED SUCCESSFULLY")
print("Scaler type:", type(scaler))

print("\nFEATURES:")
print(features)

print("\nNUMBER OF FEATURES:", len(features))

print("\nMODEL INPUT FEATURES:",
      getattr(model, "n_features_in_", "Not available"))

print("SCALER INPUT FEATURES:",
      getattr(scaler, "n_features_in_", "Not available"))

print("\nALL FILES LOADED SUCCESSFULLY!")
print("=======================================")
print("\n========== MODEL DETAILS ==========")

print("Model type:", type(model).__name__)

print("Number of outputs:",
      getattr(model, "n_outputs_", "Unknown"))

print("Number of input features:",
      getattr(model, "n_features_in_", "Unknown"))

print("Model parameters:")
print(model.get_params())

print("===================================")