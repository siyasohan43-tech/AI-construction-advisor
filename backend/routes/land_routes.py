
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from services.land_service import calculate_land_area

router = APIRouter(prefix="/land", tags=["Land Analysis"])


class LandAreaRequest(BaseModel):
    area_sqm: float = Field(gt=0)


@router.post("/calculate-area")
def calculate_area(request: LandAreaRequest):
    try:
        result = calculate_land_area(request.area_sqm)

        return {
            "success": True,
            "message": "Land area calculated successfully",
            "data": result
        }

    except Exception as error:
        raise HTTPException(status_code=400, detail=str(error))
