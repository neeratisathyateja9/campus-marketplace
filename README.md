# Campus Marketplace

A student marketplace demo built with FastAPI, SQLAlchemy, and React. It lets users create, view, filter through the API, and remove item listings.

## Current functionality
- Create listings with title, description, category, price, and seller name.
- View available listings in the React interface.
- Remove a listing.
- Store data in SQLite by default; PostgreSQL can be configured with `DATABASE_URL`.

## Run locally

### Backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r ../requirements.txt
uvicorn main:app --reload
```
The API documentation is at http://127.0.0.1:8000/docs.

### Frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## PostgreSQL
Create a database, then set `DATABASE_URL` before starting the backend:
`postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/campus_marketplace`

## Limitations
This is a learning project. It does not yet include login, verified student identities, messaging, moderation, or real payment processing. The delete endpoint is intentionally unauthenticated for local demonstration only and must be protected before public deployment.
