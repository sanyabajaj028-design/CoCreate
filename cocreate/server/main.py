from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import auth, ideas, collaborations, websockets
from app.db.database import engine, Base

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="CoCreate API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(ideas.router, prefix="/api/ideas", tags=["Ideas"])
app.include_router(collaborations.router, prefix="/api/collaborations", tags=["Collaboration"])
app.include_router(websockets.router, prefix="/api/ws", tags=["WebSockets"])

@app.get("/")
def read_root():
    return {"message": "Welcome to CoCreate API Server"}
