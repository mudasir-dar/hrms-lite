# HRMS Lite – Full Stack Application

## 📌 Project Overview
HRMS Lite is a lightweight web-based Human Resource Management System designed for internal administrative use.  
The application allows an admin to manage employee records and track daily attendance in a clean, simple, and professional interface.

The project focuses on:
- Correct business logic
- Proper validation and error handling
- Clean user experience
- Real-world full-stack deployment

---

## ✨ Features

### 👤 Employee Management
- Add employees with:
  - Employee ID (unique and non-reusable)
  - Full Name
  - Email Address
  - Department
- Field-level validation with clear error messages
- Prevent duplicate employee IDs
- Delete employees with confirmation
- Deleted employee IDs cannot be reused
- View complete employee details in a table

### 🕒 Attendance Management
- Mark attendance for employees by date
- Status can be **Present** or **Absent**
- Only one attendance record allowed per employee per date
- View attendance records per employee
- Attendance list auto-refreshes when employee selection changes
- Proper error messages for duplicate attendance

### 🎨 UI & UX
- Clean, professional layout
- Inline validation messages
- Empty state handling
- No silent failures or console-only errors
- Responsive and readable design

---

## 🛠 Tech Stack

### Frontend
- HTML
- CSS
- Vanilla JavaScript

### Backend
- Python
- FastAPI

### Database
- MongoDB (MongoDB Atlas)

### Deployment
- Frontend: Netlify
- Backend: Render

---

## 🌐 Live Application

- **Frontend:**  
  https://poetic-creponne-e0592a.netlify.app/

- **Backend API:**  
  https://hrms-lite-q9n6.onrender.com

---

## 🔌 API Endpoints

### Employees
- `POST /employees` – Add new employee
- `GET /employees` – Get all employees
- `DELETE /employees/{id}` – Delete employee

### Attendance
- `POST /attendance` – Mark attendance
- `GET /attendance/{employeeId}` – Get attendance for an employee

---

## ✅ Validations & Business Rules

- Required field validation (frontend + backend)
- Email format validation
- Employee ID must be unique and non-reusable
- Attendance allowed only once per employee per date
- Backend enforces all business rules
- Meaningful HTTP status codes and readable error messages

---

## 🖥️ Running the Project Locally

### Prerequisites
- Python 3.9+
- MongoDB Atlas account
- Git

---

### Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file inside the `backend/` directory:

```env
MONGO_URI=your_mongodb_atlas_connection_string
```

Run the backend server:

```bash
python -m uvicorn main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

### Frontend Setup

Open `frontend/js/api.js`

Set API base URL:

```js
const API = "http://127.0.0.1:8000";
```

Open `frontend/index.html` in a browser

### 📂 Project Structure

```text
hrms-lite/
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── api.js
│       ├── employees.js
│       ├── attendance.js
│       └── app.js
│
└── backend/
    ├── main.py
    ├── models.py
    ├── database.py
    ├── requirements.txt
    └── .env
```

### ⚠️ Assumptions & Limitations
- Single admin user (no authentication)
- No payroll or leave management
- Attendance tracked per employee per date
- Designed for internal/admin usage only

### 📌 Status
- Core functionality: ✅ Complete  
- UI polish: ✅ Complete  
- Deployment: ✅ Complete  
- Ready for submission 🚀
