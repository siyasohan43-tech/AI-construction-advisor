from geoalchemy2.shape import from_shape
from shapely.geometry import Polygon
from sqlalchemy.orm import Session

from models.land_model import LandAnalysis


def save_land_analysis(db: Session, land_data):

    coordinates = [
        (point.lng, point.lat)
        for point in land_data.boundary
    ]

    # Close the polygon if it is not already closed
    if coordinates[0] != coordinates[-1]:
        coordinates.append(coordinates[0])

    polygon = Polygon(coordinates)

    if not polygon.is_valid or polygon.area == 0:
        raise ValueError("Invalid land boundary")

    land_analysis = LandAnalysis(
        project_id=land_data.project_id,
        latitude=land_data.latitude,
        longitude=land_data.longitude,
        area_sqm=land_data.area_sqm,
        area_sqft=land_data.area_sqm * 10.7639,
        area_cents=land_data.area_sqm / 40.468564,
        boundary=from_shape(polygon, srid=4326)
    )

    db.add(land_analysis)
    db.commit()
    db.refresh(land_analysis)

    return land_analysis