# 🏥 Arogyata.io — Smart Hospital Management System

\<p align="center">   \<strong>A Full-Stack MERN Application for Smarter, More Efficient Hospital Management.\</strong> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/Project-Hospital%20Management-blue?style=for-the-badge](https://img.shields.io/badge/Project-Hospital%20Management-blue?style=for-the-badge)" alt="Project"/>   \<img src="[https://img.shields.io/badge/Stack-MERN-green?style=for-the-badge](https://img.shields.io/badge/Stack-MERN-green?style=for-the-badge)" alt="MERN Stack"/>   \<img src="[https://img.shields.io/badge/Backend-Node.js-brightgreen?style=for-the-badge](https://img.shields.io/badge/Backend-Node.js-brightgreen?style=for-the-badge)" alt="Node.js"/>   \<img src="[https://img.shields.io/badge/Database-MongoDB-darkgreen?style=for-the-badge](https://img.shields.io/badge/Database-MongoDB-darkgreen?style=for-the-badge)" alt="MongoDB"/> \</p>

---

## 📌 Overview

**Arogyata.io** is a full-stack Hospital Management System designed to simplify and streamline hospital operations through a centralized digital platform.

Built using the **MERN stack (MongoDB, Express.js, React.js, and Node.js)**, the application provides role-based access and dedicated workflows for patients, doctors, administrators, and hospital employees.

From patient management and appointment scheduling to laboratory reports, pharmacy operations, and billing, Arogyata.io aims to bring essential hospital services together in one integrated system.

## ✨ Key Features

### 👤 Role-Based Authentication

- Secure user registration and login.
- JWT-based authentication.
- Role-based authorization for Patients, Doctors, Admins, and Employees.
- Protected API routes using authentication middleware.

### 🧑‍⚕️ Patient Management

- Patient profile creation and management.
- Patient information retrieval.
- Access to appointments and medical information.
- Patient-related records and reports.

### 🩺 Doctor Management

- Doctor registration and profile management.
- Department and specialization information.
- Doctor availability management.
- Access to assigned patients and appointments.

### 📅 Appointment Management

- Book appointments with doctors.
- View appointment details.
- Reschedule and cancel appointments.
- Update appointment status.
- Appointment workflow management.

### 🧪 Laboratory Management

- Request laboratory tests.
- Manage pending lab reports.
- Upload laboratory reports in PDF format.
- Retrieve patient-specific laboratory reports.
- File handling using Multer.

### 💊 Pharmacy Management

- Add and manage medicines.
- Track medicine stock.
- Identify low-stock medicines.
- Manage prescriptions.

### 💳 Billing & Payment Management

- Generate patient bills.
- Retrieve billing information.
- Track payment status.
- Razorpay order creation and payment verification APIs.

### 📊 Admin & Reports

- Dashboard statistics.
- Patient, doctor, and employee management.
- Appointment overview.
- Revenue statistics.
- Department and hospital reports.
- Recent activity information.

### 🔔 Notifications

- Notification management.
- Retrieve notifications.
- Track unread notifications.
- Mark notifications as read.

---

## 🛠️ Tech Stack

| Category            | Technologies                  |
| ------------------- | ----------------------------- |
| Frontend            | React.js, Vite, Tailwind CSS  |
| Backend             | Node.js, Express.js           |
| Database            | MongoDB, Mongoose             |
| Authentication      | JSON Web Tokens (JWT), bcrypt |
| API Testing         | Postman                       |
| File Uploads        | Multer                        |
| Payment Integration | Razorpay                      |
| Development Tools   | VS Code, Git, GitHub          |

---

## 🏗️ System Architecture

Arogyata.io follows a client-server architecture.

```text
                 ┌────────────────────────┐
                 │       Frontend         │
                 │    React + Vite        │
                 │      Tailwind CSS      │
                 └───────────┬────────────┘
                             │
                         HTTP / REST
                             │
                 ┌───────────▼────────────┐
                 │       Backend          │
                 │    Node.js + Express   │
                 └───────────┬────────────┘
                             │
                 ┌───────────▼────────────┐
                 │    Middleware Layer    │
                 │                        │
                 │  JWT Authentication    │
                 │  Role Authorization    │
                 │  Request Validation    │
                 └───────────┬────────────┘
                             │
                 ┌───────────▼────────────┐
                 │     Controllers        │
                 │                        │
                 │  Business Logic        │
                 │  API Operations        │
                 └───────────┬────────────┘
                             │
                 ┌───────────▼────────────┐
                 │       MongoDB          │
                 │     Mongoose ODM       │
                 └────────────────────────┘
```

## 📁 Project Structure

```text
Arogyata.io/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

*Note: The structure above shows the main project organization. Individual frontend and backend files may vary as development progresses.*

---

## ⚙️ Getting Started

Follow these steps to run Arogyata.io locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Arogyata.io.git
```

```bash
cd Arogyata.io
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory and configure your environment variables.

Example configuration (use the exact variable names expected by your backend):

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Configure the frontend API base URL according to your Axios configuration.

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

### 4. Database Configuration

Arogyata.io uses MongoDB as its primary database.

You can use:

- MongoDB Atlas (Cloud Database)
- MongoDB Community Server (Local Database)

Make sure your MongoDB connection string is correctly configured in the backend environment variables.

---

## 🔐 Security & Authentication

Security is an important part of Arogyata.io.

The backend incorporates:

- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control.
- Protected routes and API endpoints.
- Environment variables for sensitive credentials.
- Server-side payment verification.

**Important:** Never commit your `.env` file, database credentials, JWT secrets, or payment gateway secrets to GitHub.

---

## 🧪 API Testing

Backend REST APIs are tested using **Postman**.

The application includes API modules for:

| Module         | Functionality                     |
| -------------- | --------------------------------- |
| Authentication | Registration, login, current user |
| Patients       | Patient profiles and records      |
| Doctors        | Doctor profiles and availability  |
| Appointments   | Booking and appointment status    |
| Billing        | Bill generation and payments      |
| Pharmacy       | Medicines and prescriptions       |
| Laboratory     | Test requests and report uploads  |
| Admin          | Hospital administration           |
| Reports        | Hospital analytics and statistics |
| Notifications  | Notification management           |

---

## 🚧 Project Status

Arogyata.io is an actively developed project.

| Component                 | Status                   |
| ------------------------- | ------------------------ |
| Backend API development   | Implemented              |
| JWT authentication        | Implemented              |
| Role-based authorization  | Implemented              |
| MongoDB integration       | Implemented              |
| Appointment management    | Implemented and tested   |
| Laboratory report uploads | Implemented and tested   |
| Pharmacy management       | Backend APIs implemented |
| Billing management        | Backend APIs implemented |
| Razorpay integration      | Backend APIs implemented |
| Frontend integration      | In progress              |
| Public deployment         | Not yet deployed         |

---

## 🎯 Project Goals

The primary goal of Arogyata.io is to build a centralized hospital management platform that:

- Reduces manual administrative work.
- Improves coordination between hospital departments.
- Simplifies patient and appointment management.
- Makes medical information easier to access.
- Streamlines billing, pharmacy, and laboratory workflows.

---

## 🔮 Future Enhancements

Potential improvements planned for future development:

- Online deployment and cloud hosting.
- Real-time notifications.
- Advanced analytics and interactive dashboards.
- Enhanced appointment scheduling.
- Improved reporting and data visualization.
- Additional security and performance optimizations.

---

## 👩‍💻 Author

**Shambhavi Awasthi**

B.Tech Computer Science and Engineering

Interested in Software Engineering, Full-Stack Development, Machine Learning, and building impactful technology solutions.

- GitHub: [github](https://github.com/awasthishambhavi01-wq)


---

\<p align="center">
&#x20; \<strong>⭐ If you find Arogyata.io interesting, consider giving this repository a star!\</strong>
\</p>

\<p align="center">
&#x20; \<i>Building smarter healthcare experiences through technology.\</i>
\</p>
