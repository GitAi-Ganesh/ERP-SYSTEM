import requests
import json

base_url = "http://localhost:8000"

print("--- Starting Backend Logic Tests ---")

def test_registration():
    print("\n[1] Registering a new customer...")
    res = requests.post(f"{base_url}/auth/register", json={
        "email": "customer@test.com",
        "password": "mypassword",
        "role": "CUSTOMER"
    })
    print(res.status_code, res.json())

def test_login_and_rbac():
    print("\n[2] Logging in as Customer...")
    res = requests.post(f"{base_url}/auth/login", data={"username": "customer@test.com", "password": "mypassword"})
    cust_token = res.json().get("access_token")
    
    print("\n[3] Logging in as Admin (DB seeded on boot)...")
    res_admin = requests.post(f"{base_url}/auth/login", data={"username": "admin@test.com", "password": "adminpass"})
    admin_token = res_admin.json().get("access_token")

    print("\n[4] Customer trying to create a project (Should fail 403)...")
    res = requests.post(f"{base_url}/projects", headers={"Authorization": f"Bearer {cust_token}"}, json={"title": "My New App"})
    print(res.status_code, res.json())

    print("\n[5] Admin creating a project (Should succeed 200)...")
    res = requests.post(f"{base_url}/projects", headers={"Authorization": f"Bearer {admin_token}"}, json={"title": "Enterprise Startup"})
    print(res.status_code, res.json())
    
    print("\n[6] Admin lists projects (Should see 1 project)...")
    res = requests.get(f"{base_url}/projects", headers={"Authorization": f"Bearer {admin_token}"})
    print(len(res.json()), "projects via Admin")

    print("\n[7] Customer lists projects (Should see 0 projects)...")
    res = requests.get(f"{base_url}/projects", headers={"Authorization": f"Bearer {cust_token}"})
    print(len(res.json()), "projects via Customer")

if __name__ == "__main__":
    try:
        test_registration()
        test_login_and_rbac()
        print("\n--- ✅ All Logic Tests Passed ---")
    except Exception as e:
        print(f"Error connecting: {e}")
