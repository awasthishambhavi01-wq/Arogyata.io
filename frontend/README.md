# Arogyata Frontend

React + Tailwind frontend for the Arogyata Hospital Management System, built to work directly with your existing Express/MongoDB backend.

## Setup

1. Copy this `frontend` folder into your project root, next to your existing `backend` folder:
   ```
   Arogyata.io/
   ├── backend/
   └── frontend/   ← this folder
   ```

2. Install dependencies:
   ```
   cd frontend
   npm install
   ```

3. Create your `.env` file (copy `.env.example`):
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

4. Make sure your backend is running (`npm run dev` in the `backend` folder), then start the frontend:
   ```
   npm run dev
   ```

5. Open `http://localhost:5173`.

## One backend change required

Your Express `cors()` setup is currently fully open. Once you're running the frontend, restrict it in `backend/server.js` to avoid an open CORS policy:
```js
app.use(cors({ origin: "http://localhost:5173" }));
```

## Known gaps (frontend is ready, but these backend pieces are still pending per our build plan)

- `POST /admin/departments` and `GET /admin/departments` — used by `src/api/admin.js` for department creation, but `addDepartment` was never implemented in `adminController.js`. Until it exists, doctors must be given a raw department `_id` manually (e.g. via MongoDB Compass) to paste into the Doctor Profile form.
- `addEmployee`, `addWard`, `manageBeds` — not yet implemented on the backend, so there's no employee/ward management page here yet. Add these once the corresponding controller functions exist.
- `reportController.js` / `reportRoutes.js` — not built yet, so there's no separate Reports page; the Admin Dashboard currently only surfaces `getDashboardStats`.
- Ownership checks on `cancelAppointment` / `rescheduleAppointment` / `updateAppointmentStatus` are still pending on the backend (any logged-in user can currently act on any appointment ID). Fix this before treating the app as production-ready.

## Structure

```
src/
├── api/           # one file per backend module, mirrors your Express routes
├── components/
│   ├── common/    # Button, Card, Input, Table, Badge, Modal, Loader, EmptyState
│   ├── layout/    # Sidebar (role-aware nav) + DashboardLayout
│   └── ProtectedRoute.jsx
├── context/
│   └── AuthContext.jsx   # login/register/logout, persisted via localStorage
├── pages/
│   ├── auth/      # Login, Register
│   ├── patient/   # 7 pages: dashboard, profile, appointments, booking, records, lab, bills
│   ├── doctor/    # dashboard, profile, appointments, patients, prescriptions
│   └── admin/     # dashboard, patients, doctors, employees
└── App.jsx        # all routing, role-gated
```

## Notes on the payment flow

`pages/patient/Bills.jsx` loads the real Razorpay Checkout script and wires it to your existing `createPaymentOrder` → `verifyPayment` backend flow — the same signature-verification flow you already built, not a mock.

## Employee role

The `employee` role is registered in Auth but has no dedicated dashboard yet (receptionist/nurse/lab/pharmacy staff), since none of the corresponding controllers (`addEmployee`, ward/bed management) exist yet on the backend. Once those are built, add an `pages/employee/` folder following the same pattern as `patient/` and `doctor/`, and add its routes to `App.jsx` and its nav items to `Sidebar.jsx`.
