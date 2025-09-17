# SLT Mobitel Attendance Management System

A full-stack Attendance Management System built for SLT Mobitel, designed to streamline the attendance process for both supervisors and interns. This system provides QR code-based attendance marking, real-time progress tracking, dashboards, report generation, and Excel file management.

## 🚀 Features

### 🔐 Two Separate Client Interfaces:
- **Supervisor Panel:**
  - Mark and manage attendance
  - Generate QR codes for interns
  - View intern progress and history
  - Dashboard with key metrics
  - Generate detailed reports
  - Upload and manage Excel files

- **Intern Panel:**
  - Scan QR codes to mark attendance
  - Track personal attendance progress
  - View attendance history

### 📦 Backend
- Built with **Node.js**
- RESTful API endpoints
- Secure authentication and role-based access
- QR Code generation
- Excel file parsing and processing

### 🌐 Frontend
- Developed with **React (Vite)**
- Tailwind CSS for modern, responsive UI
- Separate UIs for supervisors and interns
- Realtime data rendering and UI updates

## 🛠️ Tech Stack

- **Frontend:** React (Vite), JavaScript, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB (or specify your DB)
- **QR Code Library:** `qrcode`
- **Excel File Handling:** `xlsx` (or similar)

## 📂 Project Structure (Basic Overview)

root/ │ ├── client/ # React Vite Frontend │ ├── src/ │ ├── public/ │ └── ... │ ├── server/ # Node.js Backend │ ├── routes/ │ ├── controllers/ │ ├── models/ │ └── ... │ ├── README.md └── package.json


## 📥 Installation & Setup

### 1. Clone the repository
git clone <https://liyanagesupun10@bitbucket.org/supun088/attendancesystem.git>

cd sltmobitel-attendance-system

### 2. Setup Backend

cd server

npm install

npm run dev

### 3. Setup Frontend

cd client

npm install

npm run dev

### 4. Environment Variables

Create .env files for both frontend and backend with the necessary configuration (e.g., API URLs, DB connections).


## 📊 Report & Excel Features
Export attendance records to Excel

Import existing data via Excel upload

Auto-generate intern performance reports

## 📲 QR Code Attendance
Supervisors generate a daily QR code

Interns scan QR using their panel to mark attendance

## 👨‍💻 Author
Developed by L.S.B Hemarathne, Thisal Deelaka, Malith Iroshan, Romeshika Dewmini
Interns at SLT Mobitel