
def calculate_land_area(area_sqm: float):
    """Convert land area into commonly used units."""

    return {
        "area_sqm": round(area_sqm, 2),
        "area_sqft": round(area_sqm * 10.7639, 2),
        "area_cents": round(area_sqm / 40.468564, 2)
    }
