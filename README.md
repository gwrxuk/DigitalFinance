# AIDF Credit Intelligence Platform (CRI)

This project is a full-stack AI-driven application designed for the Asian Institute of Digital Finance (AIDF) Credit Research Initiative (CRI). It aims to productionize LLM-based credit analysis tools.

## Tech Stack

- **Backend**: FastAPI (Python), LangChain (for LLM integration), PostgreSQL (Database).
- **Frontend**: React, TypeScript, Vite.
- **Infrastructure**: Docker, Docker Compose.

## Project Structure

```
├── backend/
│   ├── app/
│   │   ├── main.py       # API Entry point
│   │   └── llm.py        # LLM Integration Logic
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.tsx       # Main UI Component
│   │   └── ...
│   ├── Dockerfile
│   └── ...
├── docker-compose.yml    # Container orchestration
└── README.md
```

## Getting Started

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop) installed and running.

### Running the Application

1. **Clone the repository** (if not already done).

2. **Start with Docker Compose**:
   ```bash
   docker-compose up --build
   ```
   This will start:
   - Backend API at `http://localhost:8000`
   - Frontend UI at `http://localhost:5173`
   - PostgreSQL Database at `localhost:5432`

3. **Access the Application**:
   Open your browser and navigate to [http://localhost:5173](http://localhost:5173).

4. **Test the Credit Analysis**:
   - Enter a Company Name.
   - Enter some dummy Financial Data.
   - Click "Analyze Credit Risk".

## Development

### Backend Development

1. Navigate to `backend/`.
2. Create virtual env: `python -m venv venv`
3. Activate env: `source venv/bin/activate` (Mac/Linux) or `venv\Scripts\activate` (Windows).
4. Install deps: `pip install -r requirements.txt`.
5. Run server: `uvicorn app.main:app --reload`.

### Frontend Development

1. Navigate to `frontend/`.
2. Install deps: `npm install`.
3. Run dev server: `npm run dev`.

## Future Roadmap

- **LLM Integration**: Replace mock logic in `backend/app/llm.py` with actual calls to OpenAI or local LLMs.
- **Database**: Implement actual data persistence using SQLAlchemy models.
- **Authentication**: Add user login for researchers.
- **Deployment**: CI/CD pipeline setup.
