import requests

BASE_URL = "http://localhost:8000"

def test_signup_and_login():
    signup_data = {
        "username": "testkid123",
        "password": "magicpassword123",
        "avatar_url": "https://api.dicebear.com/7.x/bottts/svg?seed=Felix"
    }
    
    print(f"Testing signup for: {signup_data['username']}...")
    try:
        response = requests.post(f"{BASE_URL}/auth/signup", json=signup_data)
        if response.status_code == 200:
            print("Signup successful!")
        elif response.status_code == 400:
            print("User already exists, proceeding to login test.")
        else:
            print(f"Signup failed: {response.status_code} - {response.text}")
            return

        print("Testing login...")
        login_data = {
            "username": signup_data["username"],
            "password": signup_data["password"]
        }
        response = requests.post(f"{BASE_URL}/auth/login", data=login_data)
        
        if response.status_code == 200:
            token = response.json().get("access_token")
            print("Login successful!")
            
            print("Verifying identity...")
            headers = {"Authorization": f"Bearer {token}"}
            response = requests.get(f"{BASE_URL}/users/me", headers=headers)
            if response.status_code == 200:
                print(f"Identity verified! Hello, {response.json()['username']}")
            else:
                print(f"Identity verification failed: {response.text}")
        else:
            print(f"Login failed: {response.status_code} - {response.text}")

    except Exception as e:
        print(f"Connection error: {e}")

if __name__ == "__main__":
    test_signup_and_login()
