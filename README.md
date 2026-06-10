# She Can Foundation – Full Stack NGO Website

<p align="center">
  <img src="client/src/assets/qr_code.png" alt="She Can Foundation Logo/Banner" width="120" style="border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.15);" />
</p>

<p align="center">
  A modern, production-grade full-stack web application built for <b>She Can Foundation</b>, a non-profit organization focused on promoting menstrual hygiene, child health, education, and women empowerment. This repository serves as a portfolio-worthy demonstration of building responsive user interfaces integrated with a secure backend CRM and database persistence.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
</p>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Why This Project Matters](#-why-this-project-matters)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Folder Structure](#-folder-structure)
- [Installation Guide](#-installation-guide)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Admin Dashboard Features](#-admin-dashboard-features)
- [Screenshots](#-screenshots)
- [Future Enhancements](#-future-enhancements)
- [Deployment Guide](#-deployment-guide)
- [Author](#-author)

---

## 🔍 Overview

This application bridges the gap between public social advocacy and internal administrative management. For visitors, it offers an immersive landing page explaining the foundation’s missions, displaying registered society act certificates, and accepting contact requests. For administrators, it exposes a password-protected **NGO CRM Dashboard** to view, organize, search, and update inquiries, as well as export report data as CSVs.

---

## 💡 Why This Project Matters

The **She Can Foundation** addresses critical, under-discussed challenges in local communities:
- **Menstrual Hygiene & Dignity Campaigns**: Educating school-aged girls, providing sanitary products, and removing societal taboos to prevent academic dropout rates.
- **Child Health & Nutrition**: Providing meals and medical screening support for children from marginalized communities.
- **Women Empowerment**: Empowering young women through vocational training and skill-development workshops.

*This project ensures that the foundation can securely gather, monitor, and reply to community requests, volunteer applications, and support offers in real time.*

---

## 🚀 Features

### 💻 Public-Facing Landing Page
- **Responsive Web Design**: Optimized for mobile, tablet, and desktop viewports with a fluid grid system.
- **Micro-Animations**: Uses **Framer Motion** for smooth transitions, modal slides, and button hover indicators.
- **Dark/Light Mode**: User-toggled styling preserving theme tokens, with a dedicated pale-yellow background (`#fffde7`) for the light mode layout to improve readability.
- **Interactive Modals**: Popups showing the foundation's official **Registration Certificate** and the **Donation UPI QR Code** dynamically on click.

### 📬 Contact Submission System
- **Real-Time Validation**: Instant verification of name length, message length (min 10 characters), and email formats before sending.
- **Secure Processing**: Submission requests are processed via JSON payloads to a custom Node/Express endpoint rather than client storage.
- **Polished Success UX**: An animated checkmark modal confirming secure storage by the team.

### 🛡️ Secure Admin CRM Dashboard (`/admin`)
- **Password Protection**: Restricts entry behind a secure access gate.
- **Total Analytics Bar**: Live count of total inquiries, today's arrivals, pending reviews, and contacted applicants.
- **Stable Sequential IDs**: Automatic generation of client-immutable sequence numbers (`SCF-0001`, `SCF-0002`) in chronological order.
- **Detail Viewer Modal**: Interactive popups showing the sender details, full message content, and inline `Reply via Email` shortcuts.
- **Status Management**: Dropdowns allowing admins to change submission states (`New Inquiry` ➔ `Reviewed` ➔ `Contacted` ➔ `Resolved`).
- **CSV Data Export**: A one-click button to download filtered dashboard tables as readable spreadsheet files.

---

## 🛠️ Tech Stack

| Layer | Technology | Key Use Case |
|---|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS, Framer Motion | Single-page application, custom color schemes, fluid interactive animations |
| **Icons** | Lucide React | Clean, scalable vector indicators |
| **Routing** | React Router DOM v7 | Route separation between home landing page, Admin CRM panel, and 404 handler |
| **Backend** | Node.js, Express.js | Core API endpoints, middleware routing, and request parsers |
| **Database** | MongoDB Atlas, Mongoose | Persistent cluster document storage, document schemas, and model validation |

---

## ⚙️ System Architecture

```mermaid
graph TD
    subgraph Client [React Frontend - Port 5174]
        H[Home Page] -->|POST /api/contact| F[Contact Form]
        A[Admin Dashboard] -->|GET /api/contact| T[Inquiries Table]
        A -->|PATCH /api/contact/:id/status| S[Status Update]
    end

    subgraph Server [Express Backend - Port 5000]
        R[API Router] -->|Validators| M[Mongoose Contact Model]
        DB[(MongoDB Atlas Database)]
        M -->|Save / Read| DB
    end

    F -->|Vite Proxy /api| R
    T -->|Vite Proxy /api| R
    S -->|Vite Proxy /api| R
```

---

## 📂 Folder Structure

```text
she-can-foundation/
├── client/                      # React SPA Frontend
│   ├── src/
│   │   ├── assets/              # Scanned certificates, QR codes, icons
│   │   ├── components/          # Reusable components (Navbar, ScrollProgress, etc.)
│   │   ├── hooks/               # Dark mode triggers
│   │   ├── pages/               # Page layouts (AdminDashboard, NotFound)
│   │   ├── sections/            # Landing page sections (Hero, About, ConnectForm, etc.)
│   │   ├── App.jsx              # Router entry and Modal configurations
│   │   └── index.css            # Tailwind directives and custom variables
│   ├── vite.config.js           # Proxy forwarding setup
│   └── package.json
│
├── server/                      # Node/Express Backend
│   ├── models/
│   │   └── Contact.js           # Mongoose Schema & validation
│   ├── routes/
│   │   └── contact.js           # REST routes (GET, POST, PATCH)
│   ├── index.js                 # Express app bootloader & database migration
│   ├── .env                     # Local credentials (gitignored)
│   └── package.json
│
└── README.md
```

---

## 🚀 Installation Guide

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (v18+) and [npm](https://www.npmjs.com/) installed on your local computer.

### Step 1: Clone the Repository
```bash
git clone https://github.com/naveenprasathmcse2024-sudo/she-can-foundation-fullstack.git
cd she-can-foundation-fullstack
```

### Step 2: Database Setup (MongoDB Atlas)
1. Sign in to your [MongoDB Atlas account](https://www.mongodb.com/cloud/atlas).
2. Create a new shared cluster and name the database `shecanfoundation`.
3. Navigate to **Database Access** under Security and create a database user with read/write privileges.
4. Under **Network Access**, whitelist `0.0.0.0/8` (or your local IP address) to allow inbound API connection requests.
5. Click **Connect** ➔ **Drivers** to fetch your MongoDB URI string. It will look like this:
   `mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/shecanfoundation?retryWrites=true&w=majority`

### Step 3: Server Configuration & Launch
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file inside `server/` (refer to the [Environment Variables](#-environment-variables) section below) and paste your MongoDB URI connection string.
4. Start the server in development mode:
   ```bash
   npm run dev
   ```
   *Verify that the terminal displays: `✅ MongoDB connected` and `🚀 Server running on http://localhost:5000`*

### Step 4: Client Configuration & Launch
1. Open a new terminal window and navigate to the client directory:
   ```bash
   cd ../client
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Click on the URL output in the terminal (usually `http://localhost:5174`) to load the application in your browser.

---

## 🔑 Environment Variables

The backend requires a configuration file to store the credentials. Create a file named `.env` in the root of the `/server` directory:

```env
# MongoDB Connection String (Atlas Cluster)
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxx.mongodb.net/shecanfoundation?retryWrites=true&w=majority

# Port for Backend REST Server
PORT=5000
```

*Note: The `.env` file is excluded from git commits in the server's `.gitignore` to protect production access keys.*

---

## 📡 API Endpoints

All public and administrative requests are handled by the backend server:

| Method | Endpoint | Request Body | Response (200/201) | Description |
|---|---|---|---|---|
| **POST** | `/api/contact` | `{ name, email, message }` | `{ success: true, message, data: { id, name, status, createdAt } }` | Validates and saves a new public contact inquiry. |
| **GET** | `/api/contact` | *None* | `{ success: true, count, data: [...] }` | Retrieves all inquiries sorted newest-first. Used in `/admin`. |
| **PATCH** | `/api/contact/:id/status` | `{ status }` | `{ success: true, data: { ... } }` | Updates status value (`New Inquiry`, `Reviewed`, `Contacted`, `Resolved`). |
| **GET** | `/api/health` | *None* | `{ status: "ok", db: "connected" }` | Returns uptime health status of server and database connection. |

---

## 📊 Admin Dashboard Features

The administrative portal (`/admin`) is designed for maximum efficiency:
1. **Access Control Gate**: Authenticated with the secure admin password `shecan@2024`.
2. **Stable Sequential IDs**: Every inquiry displays a clean database sequence code (`SCF-0001`, `SCF-0002`) to track incoming files easily.
3. **In-Memory Filtering**: Real-time searching by name or email, and sorting by oldest/newest date without triggering redundant database fetches.
4. **Message Drawer Modal**: Prevents table row warping. Clicking **View** pops up a full card showing the inquiry details and text.
5. **Spreadsheet Generation**: The **Export CSV** button packages your active table views (applying search filters) into a download-ready CSV spreadsheet.

---

## 📸 Screenshots

| Page | View Type | Link/Placeholder |
|---|---|---|
| **Homepage Landing** | Desktop / Light Theme | *[Screenshot Placeholder]* |
| **Homepage Landing** | Mobile / Dark Theme | *[Screenshot Placeholder]* |
| **Admin Gateway** | Gate View | *[Screenshot Placeholder]* |
| **CRM Dashboard** | Table & Analytics | *[Screenshot Placeholder]* |
| **Message Viewer** | Interactive Modal | *[Screenshot Placeholder]* |

---

## 📈 Future Enhancements

- **Auto-Email Responder**: Integrate **Nodemailer** or **SendGrid** to auto-reply to the user upon submission, and alert the administrators.
- **Payment Gateway Integration**: Add **Stripe** or **Razorpay** to accept real-time donations directly on the website instead of the QR code popup.
- **JWT Admin Authentication**: Replace session storage gates with JSON Web Tokens (JWT) and cookies for production-grade security.
- **Google Recaptcha**: Add validation check to the contact form to block automated spam bots.

---

## 🌐 Deployment Guide

### Database (MongoDB Atlas)
No server configuration change is needed; ensure that your database user permission remains active and your Atlas network whitelist includes access for your hosting backend.

### Backend (Render Deployment)
1. Sign in to your [Render dashboard](https://render.com/).
2. Create a new **Web Service** and link your GitHub repository.
3. Set the **Root Directory** to `server`.
4. Set the **Build Command** to `npm install`.
5. Set the **Start Command** to `node index.js`.
6. Under **Environment Variables**, add:
   - `MONGODB_URI` = *(your Atlas URI)*
   - `PORT` = `5000`
7. Click **Deploy Web Service** and copy the active domain (e.g., `https://she-can-server.onrender.com`).

### Frontend (Vercel Deployment)
1. Sign in to your [Vercel dashboard](https://vercel.com/).
2. Create a new project and import your repository.
3. Set the **Root Directory** to `client`.
4. Leave build settings as default (Vite is auto-detected).
5. Deploy the client.
6. *To point endpoints to Render instead of local dev proxy, ensure that your client code handles base URL configuration (e.g., configuring Axios or fetch base URLs using environment variables like `import.meta.env.VITE_API_URL`)*

---

## ✍️ Author

**Naveen Prasath**  
- **GitHub**: [naveenprasathmcse2024-sudo](https://github.com/naveenprasathmcse2024-sudo)  
- **Role**: Full Stack Developer / Software Engineering Intern  
- **Project**: She Can Foundation Redesign Submission  
