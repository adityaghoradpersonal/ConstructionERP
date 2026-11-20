# One-Time Setup

I am using uv for managing python runtimes. You can use pyenv as well but then the commands will change.

```bash
# 1. Install tools
brew install uv node

# 2. Install Python 3.12
uv python install 3.12

# 3. Go to project (Use your path)
cd /Users/aditya/Developer/ConstructionERP

# 4. Create venv
uv venv --python 3.12

# 5. Activate venv
source .venv/bin/activate

# 6. Install backend dependencies
cd backend && uv pip install -e '.[server]' && cd ..

# 7. Install frontend dependencies
cd frontend && npm install && cd ..
```

# Running the app without docker

#### **Terminal 1: Backend (Embedded Database)**

```bash
# Go to project (Use your path)
cd /Users/aditya/Developer/ConstructionERP

# Activate venv
source .venv/bin/activate

# start the embedded PostgreSQL database and the FastAPI server. It does not require Docker.
openconstructionerp serve --port 8000
```

Leave this running. It serves the backend on `http://127.0.0.1:8000`

#### **Terminal 2: Frontend (Live UI)**

```bash
cd frontend

npm run dev
```

Open **`http://localhost:5173`** in your browser