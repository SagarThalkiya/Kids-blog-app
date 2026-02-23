import requests
import time

BASE_URL = "http://localhost:8000"

def check_server():
    print("Checking if backend is running...")
    try:
        res = requests.get(f"{BASE_URL}/")
        if res.status_code == 200:
            print("Backend is ALIVE!")
        
        test_user = {
            "username": f"test_kid_{int(time.time())}",
            "password": "password123",
            "avatar_url": "https://api.dicebear.com/7.x/bottts/svg?seed=Smoke"
        }
        
        reg = requests.post(f"{BASE_URL}/auth/signup", json=test_user)
        if reg.status_code == 200:
            print("Signup works!")
        
        log = requests.post(f"{BASE_URL}/auth/login", data={"username": test_user["username"], "password": test_user["password"]})
        if log.status_code == 200:
            print("Login works!")
            print("Everything is running fine!")
        else:
            print("Login failed")

    except Exception as e:
        print(f"Could not connect: {e}")

if __name__ == "__main__":
    check_server()
