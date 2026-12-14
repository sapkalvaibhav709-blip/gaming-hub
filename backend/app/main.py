from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from .database import Base, engine
from .routers import auth
from .routers import games
from .routers import chat
from .admin import routes as admin_routes


Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="GameHub API",
    version="1.0.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


app.mount(
    "/admin/static",
    StaticFiles(directory="app/admin/static"),
    name="admin-static"
)


app.include_router(auth.router)
app.include_router(games.router)
app.include_router(admin_routes.router)
app.include_router(chat.router)


@app.get("/")
def root():
    return {
        "application": "GameHub",
        "status": "running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }