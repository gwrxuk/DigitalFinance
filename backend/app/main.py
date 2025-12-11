from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
from app.llm import analyze_credit_risk

app = FastAPI(
    title="AIDF Credit Intelligence API",
    description="Backend for AIDF-CRI LLM-driven credit solutions",
    version="0.1.0",
)

# CORS configuration
origins = [
    "http://localhost",
    "http://localhost:3000",
    "http://localhost:5173", # Vite default
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CreditAnalysisRequest(BaseModel):
    company_name: str
    financial_data: str

@app.get("/")
async def root():
    return {"message": "Welcome to AIDF Credit Intelligence API"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/api/analyze")
async def analyze_credit(request: CreditAnalysisRequest):
    try:
        result = await analyze_credit_risk(request.company_name, request.financial_data)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)

