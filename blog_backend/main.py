from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from . import models, schemas, auth
from .database import engine
from .routers import posts, auth as auth_router

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

import os
origins = [
    "http://localhost",
    "http://localhost:3000",
    "http://localhost:8000",
    "http://localhost:5173",
    os.environ.get("FRONTEND_URL", ""),
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router)
app.include_router(posts.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Blog API"}

@app.get("/users/me", response_model=schemas.User)
async def read_users_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user
