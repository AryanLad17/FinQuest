# FinQuest - Personal Finance Management System

FinQuest is a comprehensive full-stack web application designed to help users manage their personal finances through an intuitive, gamified, and highly interactive user interface. 

This project aims to provide users with a secure and responsive dashboard to track transactions, establish budgets, set savings goals, and visualize their financial health.

## 🚀 Features

- **Transaction Management**: Easily add, categorize, and track daily financial transactions.
- **Budgeting & Goals**: Set up budgets and keep an eye on your progress towards various savings goals.
- **Data Visualization**: Real-time interactive charts and graphs using Recharts.
- **Gamified Elements**: Engage with financial tracking through gamified mechanics to encourage consistent habits.
- **Secure Authentication**: User sign-up and login functionality with JWT and secure data access protocols.
- **Modern UI Edge**: Built meticulously with Tailwind CSS, Framer Motion, and GSAP for fluid, stunning micro-animations and user experience.
- **Spline 3D Integration**: Seamless integration of interactive 3D assets to provide a unique and premium feel.

## 💻 Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, GSAP
- **State Management**: Zustand
- **Charting**: Recharts
- **Icons**: Lucide React
- **3D Graphics**: @splinetool/react-spline
- **Routing**: React Router DOM v7

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL (via `mysql2`)
- **Other utilities**: CORS, dotenv

## 📂 Project Structure

```text
├── backend/                  # Node.js + Express backend
│   ├── config/               # Database and environment configurations
│   ├── routes/               # API endpoint configurations
│   ├── server.js             # Entry point for backend server
│   └── package.json          # Backend dependencies
├── src/                      # React frontend source files
│   ├── components/           # Reusable UI components
│   ├── pages/                # Application views/pages
│   ├── App.jsx               # Main React Application
│   └── main.jsx              # Application entry point
├── package.json              # Main project/frontend dependencies
└── tailwind.config.js        # Tailwind CSS configuration
```

## 🛠️ Getting Started

### Prerequisites

Ensure that you have the following installed on your machine:
- [Node.js](https://nodejs.org/en/) (v16.0 or higher)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/)

### Installation & Setup

1. **Clone the repository** (if not already local)
2. **Install frontend AND global dependencies**:
   ```bash
   npm install
   ```
3. **Install backend dependencies**:
   ```bash
   cd backend
   npm install
   ```

### 🗄️ Database Configuration

1. Ensure your local MySQL server is running.
2. In the `backend` folder, create a `.env` file based on your local MySQL setup:

   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=finquest_db
   ```
3. Run any initial SQL scripts to set up the `finquest_db` database and its corresponding tables (Accounts, Transactions, Budgets, Goals, Users).

### ▶️ Running the Application

This project uses `concurrently` to run both the frontend developer server (Vite) and the backend API (Node.js) using a single command. 

From the **root folder** of the project, run:

```bash
npm run dev
```

- The **frontend** will be available at `http://localhost:5173` (or depending on Vite's open port).
- The **backend API** will run on `http://localhost:5000` (or as configured in `.env`).

## ✍️ Author & Contributions
Aryan Lad
Neeraj Khore

This application is built as part of an advanced full-stack development journey focusing on MySQL data integration, sophisticated UI implementations, and secure architecture.
