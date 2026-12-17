# 🏥 Arogyata.io — Smart Hospital Management System

# 🏥 Arogyata.io — Smart Hospital Management System

<p align="center">
  <strong>A Full-Stack MERN Application for Smarter, More Efficient Hospital Management</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Stack-MERN-3C873A?style=for-the-badge" alt="MERN Stack"/>
  <img src="https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
  <img src="https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB"/>
</p>

---

---

## 📌 Overview

**Arogyata.io** is a full-stack Hospital Management System designed to simplify and streamline hospital operations through a centralized digital platform.

Built using the **MERN stack (MongoDB, Express.js, React.js, and Node.js)**, the application provides role-based access and dedicated workflows for patients, doctors, administrators, and hospital employees.

From patient management and appointment scheduling to laboratory reports, pharmacy operations, and billing, Arogyata.io brings essential hospital services together in one integrated platform.

## ✨ Key Features

### 🔐 Authentication & Authorization
- User registration and login.
- JWT-based authentication.
- Role-based access control for Patients, Doctors, Admins, and Employees.
- Protected API routes using authentication middleware.
- Password hashing using bcrypt.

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
- File upload handling using Multer.

### 💊 Pharmacy Management
- Add and manage medicines.
- Track medicine stock.
- Identify low-stock medicines.
- Manage prescriptions.

### 💳 Billing & Payments
- Generate patient bills.
- Retrieve billing information.
- Track payment status.
- Razorpay order creation and payment verification APIs.

### 📊 Admin Dashboard & Reports
- Dashboard statistics.
- Patient, doctor, and employee management.
- Appointment overview.
- Revenue statistics.
- Department and hospital reports.
- Recent activity information.

### 🔔 Notification Management
- Create and retrieve notifications.
- Track unread notifications.
- Mark notifications as read.
- Manage notification records.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| API Testing | Postman |
| File Uploads | Multer |
| Payment Integration | Razorpay |
| Development Tools | VS Code, Git, GitHub |

---

## 🏗️ System Architecture

Arogyata.io follows a client-server architecture in which the React frontend communicates with the Express backend through REST APIs.

```mermaid
flowchart TD
    A["React Frontend<br/>Vite + Tailwind CSS"] -->|HTTP / REST API| B["Express.js Server"]
    B --> C["Authentication & Authorization<br/>JWT Middleware"]
    C --> D["Controllers<br/>Business Logic"]
    D --> E["Mongoose Models"]
    E --> F[("MongoDB Database")]
    D --> G["Multer<br/>File Uploads"]
    D --> H["Razorpay APIs"]
```

---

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
│   ├── uploads/
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to set up and run Arogyata.io locally.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB Atlas or MongoDB Community Server
- Git
- A code editor such as VS Code

### 1. Clone the Repository

```bash
git clone https://github.com/awasthishambhavi01-wq/Arogyata.io.git
```

Navigate to the project directory:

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

Create a `.env` file inside the backend directory.

Example configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

Use the exact environment variable names required by your backend configuration.

Start the backend server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Configure the frontend API base URL according to your Axios configuration.

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

### 4. Database Configuration

Arogyata.io uses MongoDB as its primary database.

You can configure either:

- MongoDB Atlas — Cloud database.
- MongoDB Community Server — Local database.

Ensure that your MongoDB connection string is correctly configured in the backend environment variables.

---

## 🔐 Security & Authentication

Security is an important part of Arogyata.io.

The backend incorporates:

- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control.
- Protected API endpoints.
- Environment variables for sensitive credentials.
- Server-side payment verification.

**Security Note:** Never commit your `.env` file, database credentials, JWT secrets, or payment gateway secrets to GitHub.

---

## 🧪 API Testing

Backend REST APIs are tested using **Postman**.

The application includes API modules for:

| Module | Functionality |
|---|---|
| Authentication | Registration, login, current user |
| Patients | Patient profiles and records |
| Doctors | Doctor profiles and availability |
| Appointments | Booking and appointment status |
| Billing | Bill generation and payments |
| Pharmacy | Medicines and prescriptions |
| Laboratory | Test requests and report uploads |
| Admin | Hospital administration |
| Reports | Hospital analytics and statistics |
| Notifications | Notification management |

---

## 🚧 Development Status

Arogyata.io is an actively developed project.

| Component | Status |
|---|---|
| Backend API development | Implemented |
| JWT authentication | Implemented |
| Role-based authorization | Implemented |
| MongoDB integration | Implemented |
| Appointment management | Implemented and tested |
| Laboratory report uploads | Implemented and tested |
| Pharmacy management | Implemented and tested |
| Billing management | Implemented and tested |
| Razorpay integration | Implemented and tested |
| Frontend application | Built |
| Frontend-backend integration | Built |


---

## 🔮 Future Enhancements

- Online deployment and cloud hosting.
- Real-time notifications.
- Advanced analytics and interactive dashboards.
- Enhanced appointment scheduling.
- Improved reporting and data visualization.
- Additional security and performance optimizations.

---

## 👩‍💻 Author

**Shambhavi Awasthi**

B.Tech — Computer Science and Engineering

Interested in Software Engineering, Full-Stack Development, Machine Learning, and building impactful technology solutions.

- **GitHub:** [awasthishambhavi01-wq](https://github.com/awasthishambhavi01-wq)
- **LinkedIn:** [Connect with me](https://www.linkedin.com/in/shambhavi-awasthi-5472782aa/)

---


---

<p align="center">
  ⭐ If you find Arogyata.io interesting, consider giving this repository a star!
</p>

<p align="center">
  <strong>Building smarter healthcare experiences through technology. ❤️</strong>
</p>

