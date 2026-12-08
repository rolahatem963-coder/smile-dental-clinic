# 🦷 Smile Dental Clinic - Appointment Booking Web Application

A clean, responsive, full-stack web application for **Smile Dental Clinic** that allows patients to browse available dentists, book appointments with client-side validation, and review, confirm, or cancel their reservations.

---

## ✨ Features

- **Clinic Landing Page (`index.html`)**: Showcases the clinic's services, available doctors, specialties, and working days.
- **Appointment Booking (`booking.html`)**:
  - Interactive form to enter patient details, select a doctor, and choose a preferred date and time slot.
  - Built-in HTML5 client-side input validation (letters and spaces only for names; strict 11-digit numeric format for phone numbers).
- **Booking Review & Management (`confirm.html`)**:
  - Displays a summary of the submitted appointment details.
  - Allows patients to **Confirm** or **Cancel** their booking dynamically using the Fetch API without reloading the page.
- **RESTful Backend (`server.js`)**: Built with **Node.js** and **Express.js** to serve static files, handle form submissions, and manage in-memory booking operations (Create, Read, Delete).

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (Fetch API)
- **Backend**: Node.js, Express.js

---

## 📂 Project Structure

```text
smile-dental-clinic/
├── index.html       # Home page & doctors directory
├── booking.html     # Appointment booking form with validation
├── confirm.html     # Appointment review, confirmation & cancellation page
├── style.css        # Responsive styling and layout
├── server.js        # Express server and API endpoints
└── README.md        # Project documentation
