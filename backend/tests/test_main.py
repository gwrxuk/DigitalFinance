from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_read_main():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to AIDF Credit Intelligence API"}

def test_analyze_credit():
    payload = {
        "company_name": "Test Corp",
        "financial_data": "Revenue grew by 20%"
    }
    response = client.post("/api/analyze", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["company"] == "Test Corp"
    assert "risk_score" in data

