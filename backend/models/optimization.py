
import numpy as np


def calculate_objectives(predictions):
    """
    Calculate optimization objectives
    using ML-predicted metallic glass properties.
    """

    dmax = predictions["Dmax"]
    tx = predictions["Tx"]
    tl = predictions["Tl"]
    tg = predictions["Tg"]

    objectives = {
        "maximize_Dmax": dmax,
        "maximize_Tx": tx,
        "minimize_Tl": tl,
        "glass_transition_temperature": tg
    }

    return objectives


def validate_composition(composition):
    """
    Validate alloy composition percentages.
    """

    total = sum(composition.values())

    if not np.isclose(total, 100.0, atol=0.01):
        raise ValueError(
            "Composition percentages must total 100."
        )

    return True


def get_optimization_status():
    return {
        "status": "ready",
        "message": "Optimization module initialized"
    }
