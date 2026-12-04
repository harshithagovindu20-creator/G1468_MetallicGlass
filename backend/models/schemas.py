
from pydantic import BaseModel, Field


class PredictionInput(BaseModel):
    Zr_at_percent: float = Field(ge=0)
    Cu_at_percent: float = Field(ge=0)
    Ni_at_percent: float = Field(ge=0)
    Al_at_percent: float = Field(ge=0)


class PredictionOutput(BaseModel):
    Dmax: float
    Tx: float
    Tl: float
    Tg: float


class HealthResponse(BaseModel):
    status: str
    message: str
