# 🏥 Hospital Management System API

A comprehensive hospital management backend built with **Node.js**, **Express**, and **MongoDB**.

## ✨ Features

- 🔐 JWT Authentication with 5 roles (Admin, Doctor, Nurse, Receptionist, Patient)
- 🏢 Department Management with real-time bed availability tracking
- 👨‍⚕️ Doctor Management with schedules and specializations
- 🗓️ Appointment Booking with conflict detection
- 📋 Medical Records with prescriptions and lab results
- 📊 Hospital Statistics dashboard

## 🛠 Tech Stack
Node.js • Express.js • MongoDB • Mongoose • JWT • bcryptjs

## 🚀 Getting Started

```bash
git clone https://github.com/bi3hoy555/hospital-management-system
cd hospital-management-system
npm install
cp .env.example .env
npm run dev
```

## 📡 API Endpoints

### Auth
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/auth/me | Private |

### Doctors
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/doctors | Public |
| GET | /api/doctors/:id | Public |
| GET | /api/doctors/:id/schedule | Public |
| POST | /api/doctors | Admin |
| PUT | /api/doctors/:id | Admin/Doctor |

### Departments
| Method | Endpoint | Access |
|--------|----------|--------|
| GET | /api/departments | Public |
| GET | /api/departments/beds | Public |
| GET | /api/departments/stats | Admin |
| POST | /api/departments | Admin |

### Appointments
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/appointments | Patient |
| GET | /api/appointments/my | Patient |
| GET | /api/appointments/doctor | Doctor |
| GET | /api/appointments | Admin/Receptionist |
| PUT | /api/appointments/:id/status | Admin/Doctor |
| PUT | /api/appointments/:id/cancel | Private |

### Medical Records
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/medical-records | Doctor |
| GET | /api/medical-records/my | Patient |
| GET | /api/medical-records/patient/:id | Admin/Doctor |
| GET | /api/medical-records/:id | Private |
| PUT | /api/medical-records/:id | Doctor/Admin |

## 👤 Author
**Bishoy Ibrahim** — [github.com/bi3hoy555](https://github.com/bi3hoy555)
