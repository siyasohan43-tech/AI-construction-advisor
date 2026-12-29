from pydantic import BaseModel, Field
from typing import List


class Coordinate(BaseModel):
    lat: float
    lng: float


class LandAnalysisRequest(BaseModel):
    project_id: int = Field(gt=0)
    latitude: float
    longitude: float
    area_sqm: float = Field(gt=0)
    boundary: List[Coordinate] = Field(min_length=3)