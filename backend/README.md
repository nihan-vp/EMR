# EMR System Backend

## Setup Instructions

1. **Clone the repository**
2. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```
3. **Configure environment variables:**
   - Copy `.env.example` to `.env` and update values as needed.
4. **Run MongoDB locally** (or update `MONGO_URI` for Atlas)
5. **Seed the database:**
   ```bash
   npm run seed
   ```
6. **Start the server:**
   ```bash
   npm run dev
   ```
   The API will be available at `http://localhost:5000`.

## Main API Endpoints

- `/api/auth` - Authentication (login, register, logout)
- `/api/users` - User management
- `/api/patients` - Patient management
- `/api/appointments` - Appointment management
- `/api/encounters` - Clinical notes/encounters
- `/api/vitals` - Vital signs & nursing notes
- `/api/prescriptions` - Prescription management
- `/api/medicines` - Medicine inventory
- `/api/labrequests` - Lab requests
- `/api/billings` - Billing & payments
- `/api/notifications` - Notifications
- `/api/auditlogs` - Audit logs
- `/api/documents` - Document uploads

## Features
- JWT authentication & role-based access
- Modular controllers, routes, models
- File upload support (multer)
- Centralized error handling
- Seed data for all main modules

## User Roles
- Admin, Doctor, Nurse, Receptionist, Lab Technician, Pharmacist

## Default Users (all passwords: `Password123`)
- admin@emr.com (Admin)
- doctor@emr.com (Doctor)
- nurse@emr.com (Nurse)
- reception@emr.com (Receptionist)
- lab@emr.com (Lab Technician)
- pharma@emr.com (Pharmacist)

---

For frontend setup, see the `frontend/README.md`.
