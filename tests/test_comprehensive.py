import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from blog_backend.database import Base
from blog_backend.main import app
from blog_backend.dependencies import get_db
from blog_backend.auth import get_password_hash

# Setup in-memory database for testing
SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db
client = TestClient(app)

@pytest.fixture(autouse=True)
def setup_database():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)

# --- 1. Root API Test ---
def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert "Welcome" in response.json()["message"]

# --- 2. Authentication Tests ---
def test_user_signup_and_login():
    # Signup
    signup_data = {
        "username": "magic_kid",
        "password": "secret_password",
        "avatar_url": "https://api.dicebear.com/7.x/bottts/svg?seed=Felix"
    }
    response = client.post("/auth/signup", json=signup_data)
    assert response.status_code == 200
    assert response.json()["username"] == "magic_kid"

    # Duplicate Signup Fail
    response = client.post("/auth/signup", json=signup_data)
    assert response.status_code == 400
    assert "taken" in response.json()["detail"]

    # Login
    login_data = {"username": "magic_kid", "password": "secret_password"}
    response = client.post("/auth/login", data=login_data)
    assert response.status_code == 200
    assert "access_token" in response.json()
    token = response.json()["access_token"]

    # Get Me
    headers = {"Authorization": f"Bearer {token}"}
    response = client.get("/users/me", headers=headers)
    assert response.status_code == 200
    assert response.json()["username"] == "magic_kid"

# --- 3. Story Management Tests ---
def test_story_lifecycle():
    # 1. Signup & Login
    client.post("/auth/signup", json={
        "username": "story_teller", "password": "pass", "avatar_url": "url"
    })
    login_res = client.post("/auth/login", data={"username": "story_teller", "password": "pass"})
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # 2. Create Story
    story_data = {"title": "The Magic Forest", "content": "Once upon a time..."}
    response = client.post("/posts/", json=story_data, headers=headers)
    assert response.status_code == 201
    post_id = response.json()["id"]

    # 3. Read Stories (Public)
    response = client.get("/posts/")
    assert response.status_code == 200
    assert len(response.json()) >= 1
    assert response.json()[0]["title"] == "The Magic Forest"

    # 4. Unauthorized Delete (by guest)
    response = client.delete(f"/posts/{post_id}")
    assert response.status_code == 401 # No token

    # 5. Unauthorized Delete (by another user)
    client.post("/auth/signup", json={
        "username": "mean_kid", "password": "pass", "avatar_url": "url"
    })
    bad_login = client.post("/auth/login", data={"username": "mean_kid", "password": "pass"})
    bad_token = bad_login.json()["access_token"]
    bad_headers = {"Authorization": f"Bearer {bad_token}"}
    
    response = client.delete(f"/posts/{post_id}", headers=bad_headers)
    assert response.status_code == 403
    assert "author" in response.json()["detail"]

    # 6. Authorized Delete
    response = client.delete(f"/posts/{post_id}", headers=headers)
    assert response.status_code == 204

    # 7. Verify Deleted
    response = client.get(f"/posts/{post_id}")
    assert response.status_code == 404
