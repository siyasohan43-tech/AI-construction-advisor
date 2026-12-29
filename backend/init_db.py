from database.connection import engine, Base
from models import User, ConstructionProject, LandAnalysis

# Create all registered database tables
Base.metadata.create_all(bind=engine)

print("All database tables created successfully!")