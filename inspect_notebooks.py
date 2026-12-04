import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

notebooks = [
    "METALLIC_GLASS.ipynb",
    "METALLIC_GLASS1.ipynb"
]

keywords = [
    "Dmax", "Tg", "Tx", "Tl",
    "best_model", "model.fit",
    "target", "y_train", "joblib.dump"
]

for notebook_name in notebooks:

    path = BASE_DIR / notebook_name

    print("\n" + "=" * 60)
    print("NOTEBOOK:", notebook_name)
    print("=" * 60)

    if not path.exists():
        print("Notebook not found!")
        continue

    with open(path, "r", encoding="utf-8") as f:
        notebook = json.load(f)

    for index, cell in enumerate(notebook.get("cells", [])):

        if cell.get("cell_type") != "code":
            continue

        source = "".join(cell.get("source", []))

        if any(word.lower() in source.lower()
               for word in keywords):

            print(f"\n--- CELL {index} ---")
            print(source[:2500])