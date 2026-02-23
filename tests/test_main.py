from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from blog_backend import models
from blog_backend.database import Base
from blog_backend.main import app
from blog_backend.dependencies import get_db

SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base.metadata.create_all(bind=engine)

def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to the Blog API"}

def test_create_and_read_post():
    # Create user and login
    username = "testuser"
    password = "testpassword"
    client.post(
        "/auth/signup",
        json={"username": username, "password": password, "avatar_url": "http://example.com/avatar.jpg"},
    )
    response = client.post(
        "/auth/login",
        data={"username": username, "password": password},
    )
    assert response.status_code == 200
    token = response.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Create
    response = client.post(
        "/posts/",
        json={"title": "Test Title", "content": "Test Content"},
        headers=headers,
    )
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "Test Title"
    assert data["content"] == "Test Content"
    assert "id" in data
    post_id = data["id"]

    # Read
    response = client.get(f"/posts/{post_id}")
    assert response.status_code == 200
    assert response.json()["title"] == "Test Title"

    # List
    response = client.get("/posts/")
    assert response.status_code == 200
    posts = response.json()
    assert len(posts) > 0
    # Verify the created post is in the list
    post_ids = [p["id"] for p in posts]
    assert post_id in post_ids
