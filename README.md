# Job Portal Frontend (Vite + React + Tailwind)

This is a lightweight frontend scaffold matching the UI and API wiring we've been working on.
It includes:
- React + Vite
- Tailwind CSS
- Redux Toolkit (auth slice)
- Axios instance configured for your backend
- Pages: Home, Jobs, Login, Register, Candidate/Recruiter/Admin dashboards

## Setup

1. Unzip the project and open terminal in the project folder.
2. Install deps:
   ```
   npm install
   ```
3. Start dev server:
   ```
   npm run dev
   ```
4. Ensure your backend runs on `http://localhost:8082` (or set `VITE_API_BASE_URL` in `.env`).

## Notes

- The project is intentionally minimal but complete enough to run and integrate with your backend.
- Replace placeholder images and expand components as needed.
- For debugging API calls, open browser console to see `[API →]` and `[API ←]` logs.

