
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import Land Analysis router
from routes.land_routes import router as land_router


# Create FastAPI application
app = FastAPI(
    title="AI Construction Advisor API",
    description="Backend for AI-powered residential construction planning",
    version="1.0.0"
)


# Allow React frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register Land Area Analysis routes
app.include_router(land_router)


# Home route
@app.get("/")
def home():
    return {
        "message": "AI Construction Advisor Backend is running!"
    }


# Health check route
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "Backend is working properly"
    }


# Test route
@app.get("/test")
def test():
    return {
        "message": "API connection successful"
    }
