from sqlalchemy.orm import Session
from fastapi import Depends
from database.connection import SessionLocal
from schemas.land_schema import LandAnalysisRequest
from services.land_analysis_service import save_land_analysis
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

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/save-analysis")
def save_analysis(
    land_data: LandAnalysisRequest,
    db: Session = Depends(get_db)
):
    try:
        result = save_land_analysis(db, land_data)

        return {
            "success": True,
            "message": "Land analysis saved successfully",
            "data": {
                "id": result.id,
                "project_id": result.project_id,
                "area_sqm": result.area_sqm,
                "area_sqft": result.area_sqft,
                "area_cents": result.area_cents
            }
        }

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))