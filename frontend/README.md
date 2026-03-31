# EMR System Frontend

## Setup Instructions

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```
2. **Configure environment variables:**
   - Copy `.env.example` to `.env` and update the API URL if needed.
3. **Start the development server:**
   ```bash
   npm start
   ```
   The app will be available at `http://localhost:3000`.

## Features
- React + Redux Toolkit for state management
- React Router v6 for routing
- Tailwind CSS for modern UI
- Axios for API calls (with JWT token interceptor)
- Protected routes and role-based access
- Responsive, clean dashboard and login UI

## Pages
- Login
- Dashboard (role-based)
- Patients list
- 404 Not Found

## Next Steps
- Add more pages and components for appointments, prescriptions, lab, billing, etc.
- Implement role-based dashboards and sidebars
- Add notifications, profile, and settings pages

---

For backend setup, see the `backend/README.md`.
