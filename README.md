# Healthcare Appointment Booking System

A simple full-stack web application that allows users to search for doctors, view their profiles, check availability, and book appointments.  
Built using **React** for the frontend and **Node.js + Express** for the backend with an in-memory datastore (for demo purposes).

---

##  Tools / Libraries Used

### Frontend
- **React** – Component-based UI framework.
- **React Router DOM** – Client-side routing between pages (landing, profile).
- **CSS** – Custom styling for responsive and clean UI.
- **Vite** – Fast development build tool.

### Backend
- **Node.js** – JavaScript runtime for backend.
- **Express** – Web framework for building REST APIs.
- **express-validator** – Input validation for booking forms.
- **uuid** – Generate unique IDs for appointments.
- **CORS** – Enable cross-origin requests for frontend-backend communication.
- **body-parser** – Parse JSON requests.

---


## challenges 
    Browser blocking unsafe port (6000)
Problem: Chrome blocked requests to port 6000 with ERR_UNSAFE_PORT.

Solution: Changed backend port to 6001 (safe port) and updated frontend API calls.

Form Validation
Problem: Need to ensure invalid bookings (past dates, incorrect email formats) are rejected.

Solution: Used express-validator in backend and basic regex checks in frontend.

## improvements with the time.

Implementing the payment section after successfully booking.

Integrate a real database (MongoDB / PostgreSQL) instead of in-memory storage.

Implement authentication so users can log in, view, and manage their appointments.

Email/SMS notifications for appointment confirmation and reminders.

Calendar view to visually select available slots.

Deployment to a cloud platform like Vercel (frontend) and Render/Heroku (backend).

#screenshots 
<img width="1920" height="1029" alt="image" src="https://github.com/user-attachments/assets/72cbb869-4c01-40b8-a00e-682de7b715e1" />
<img width="1920" height="1020" alt="image" src="https://github.com/user-attachments/assets/7e46faae-fb38-4228-9e07-5bf19b6d982f" />
<img width="1920" height="1026" alt="image" src="https://github.com/user-attachments/assets/93679992-a575-4609-8076-59223d997b44" />
<img width="1902" height="955" alt="image" src="https://github.com/user-attachments/assets/1db83825-ef72-4d50-bb18-e157829af60c" />
<img width="1907" height="965" alt="image" src="https://github.com/user-attachments/assets/82166f58-6611-45d1-9dbd-5d3c44cb32a4" />








