from sqlalchemy import Column, Integer, Float, ForeignKey, DateTime, String
from sqlalchemy.sql import func
from geoalchemy2 import Geometry
from database.connection import Base


class LandAnalysis(Base):
    __tablename__ = "land_analyses"

    id = Column(Integer, primary_key=True, index=True)

    project_id = Column(
        Integer,
        ForeignKey("construction_projects.id"),
        nullable=False
    )

    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)

    area_sqm = Column(Float, nullable=False)
    area_sqft = Column(Float, nullable=False)
    area_cents = Column(Float, nullable=False)

    # Actual land boundary stored as a spatial polygon
    boundary = Column(
        Geometry("POLYGON", srid=4326),
        nullable=True
    )

    soil_type = Column(String(100), nullable=True)
    flood_exposure = Column(String(100), nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())