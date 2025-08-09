
---

## **Backend README.md**


# 🐞 Bug Tracking System - Backend

This is the **backend** API for the in-house Bug Tracking System, built with **Node.js**, **Express.js**, and **MongoDB**.  
It handles authentication, authorization, CRUD operations for users, projects, and bugs, and file uploads.

---

## 🚀 Features

- **JWT Authentication & Role-based Authorization**
- **User Management**: Create, edit, delete, and filter by role.
- **Project Management**: Assign multiple QAs and Developers.
- **Bug Management**: Create, edit, delete, assign, and upload screenshots.
- **File Uploads**: Handled via Multer.
- **Secure Password Hashing**: Using bcrypt.

---

## 🛠 Tech Stack

- **Node.js** + **Express.js**
- **MongoDB** + **Mongoose**
- **Multer** (File uploads)
- **JWT** (Authentication)
- **bcrypt** (Password hashing)
- **dotenv** (Environment variables)

---

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/bug-tracking-backend.git
cd bug-tracking-backend

# Install dependencies
npm install

# Start development server
npm run dev
