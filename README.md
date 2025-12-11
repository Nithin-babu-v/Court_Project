# 🏸 Court Booking System (Frontend Progress)

This project is a Badminton Court Booking System built based on the assignment requirements.

Right now, only the **frontend part** is implemented.  
Backend structure is created but backend logic is **not implemented yet**.

This README covers EXACTLY what has been built so far.

---

# ✅ Features Completed So Far

### ✔ Booking Page (Frontend)
- Select date
- Select time slot
- Choose court
- Choose equipment
- Clean UI using CSS (desktop view)

### ✔ Admin Dashboard (Frontend)
Displays:
- Courts (dummy data)
- Coaches (dummy data)
- Equipment (dummy data)
- Bookings (dummy data)

### ✔ Services Layer (Frontend)
Folder: `frontend/src/services/`

Contains:
- `courtService.js`
- `coachService.js`
- `equipmentService.js`
- `bookingService.js`

These currently return **dummy static data** (because backend is not built yet).

### ✔ Navigation Added (React Router)
- `/` → Booking Page  
- `/admin` → Admin Dashboard  
- Navbar added for switching pages

### ✔ CSS
- `booking.css`  
- `admin.css`

---

# 📁 Project Folder Structure (What We Have Built)

CourtBookingSystem/
│
├── backend/ # Structure only (not implemented)
│ ├── config/
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middleware/
│ └── server.js
│
├── frontend/
│ ├── public/
│ ├── src/
│ │ ├── components/ # (Empty for now)
│ │ ├── pages/
│ │ │ ├── BookingPage.js
│ │ │ └── AdminDashboard.js
│ │ ├── services/
│ │ │ ├── courtService.js
│ │ │ ├── coachService.js
│ │ │ ├── equipmentService.js
│ │ │ └── bookingService.js
│ │ ├── styles/
│ │ │ ├── booking.css
│ │ │ └── admin.css
│ │ ├── App.js
│ │ └── index.js
│ └── package.json
│
└── README.md

# Install React deps (if you used create-react-app some are already installed):
npm install react-router-dom axios


