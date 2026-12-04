
import os
import joblib

path = os.path.join(
    os.path.dirname(__file__),
    "models",
    "features.pkl"
)

features = joblib.load(path)

print("Features file type:", type(features))
print("Features file contents:")
print(features)
