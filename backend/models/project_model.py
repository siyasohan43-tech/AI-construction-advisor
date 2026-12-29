from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.sql import func
from database.connection import Base


class ConstructionProject(Base):
    __tablename__ = "construction_projects"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    project_name = Column(String(150), nullable=False)
    location = Column(String(255), nullable=True)

    land_area_sqm = Column(Float, nullable=True)
    land_area_sqft = Column(Float, nullable=True)
    land_area_cents = Column(Float, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())