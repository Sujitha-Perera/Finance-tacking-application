# Finance Tracking Application

A full-stack web application for personal financial management that allows users to track transactions, set budgets, manage categories, and visualize their financial data through interactive dashboards.


## System Architecture Overview

The Finance Tracking Application follows a **client-server architecture** with a clear separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                         │
│              React + Vite + Tailwind CSS                    │
│   ┌────────────────────────────────────────────────────┐   │
│   │  Pages: Dashboard, Transactions, Budgets, etc.    │   │
│   │  Components: Charts, Forms, Tables, UI            │   │
│   │  State Management: Context API (Auth)             │   │
│   └────────────────────────────────────────────────────┘   │
└─────────────────┬──────────────────────────────────────────┘
                  │ HTTPS/REST API
                  │
┌─────────────────▼──────────────────────────────────────────┐
│                     SERVER LAYER                           │
│            Express.js + Node.js                            │
│   ┌────────────────────────────────────────────────────┐   │
│   │  Authentication: JWT Middleware                    │   │
│   │  Routes: Auth, Transactions, Budgets, Categories   │   │
│   │  Controllers: Business Logic                       │   │
│   │  Models: Sequelize ORM                             │   │
│   └────────────────────────────────────────────────────┘   │
└─────────────────┬──────────────────────────────────────────┘
                  │ Database Connection (Sequelize)
                  │
┌─────────────────▼──────────────────────────────────────────┐
│                   DATA LAYER                               │
│            MySQL Database                                 │
│   ┌────────────────────────────────────────────────────┐   │
│   │  Tables: Users, Categories, Transactions, Budgets  │   │
│   │  Relationships: 1-to-Many, Cascading               │   │
│   └────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
```

### Key Components:

1. **Frontend**: React SPA with component-based architecture, form validation, and authentication context
2. **Backend**: Express.js REST API with middleware for CORS, authentication, and logging
3. **Database**: MySQL with Sequelize ORM for data persistence
4. **Authentication**: JWT-based token authentication with bcrypt password hashing

---

## Database Design

### Entity-Relationship Diagram (ERD)

```
┌─────────────────────────┐
│         Users           │
├─────────────────────────┤
│ id (PK)                 │
│ name                    │
│ email (UNIQUE)          │
│ password                │
│ createdAt               │
│ updatedAt               │
└────────────┬────────────┘
             │ 1:N
             │
    ┌────────┴──────────┬──────────────┐
    │                   │              │
    │                   │              │
┌───▼──────────┐  ┌────▼────────┐  ┌─▼──────────────┐
│ Categories   │  │Transactions │  │   Budgets      │
├──────────────┤  ├─────────────┤  ├────────────────┤
│ id (PK)      │  │ id (PK)     │  │ id (PK)        │
│ name         │  │ title       │  │ limit          │
│ type (FK)    │  │ amount      │  │ spent          │
│ UserId (FK)  │  │ type        │  │ month          │
│ createdAt    │  │ date        │  │ UserId (FK)    │
│ updatedAt    │  │ note        │  │ CategoryId(FK) │
│              │  │ UserId (FK) │  │ createdAt      │
│              │  │ CategoryId  │  │ updatedAt      │
│ ENUM:        │  │   (FK)      │  │                │
│ - income     │  │ createdAt   │  │                │
│ - expense    │  │ updatedAt   │  │                │
└──────────────┘  └─────────────┘  └────────────────┘
       │                │                  │
       │ 1:N            │ 1:N              │ 1:N
       └────────────────┴──────────────────┘
                    │
                Budgets can link
              to Categories for
              budget tracking per
                  category
```

### Database Schema Details

#### Users Table

- **Purpose**: Stores user account information
- **Fields**:
  - `id`: Auto-increment primary key
  - `name`: User's full name
  - `email`: Unique email identifier
  - `password`: Bcrypt hashed password
  - `createdAt/updatedAt`: Timestamps

#### Categories Table

- **Purpose**: Defines income and expense categories
- **Fields**:
  - `id`: Auto-increment primary key
  - `name`: Category name (e.g., "Food", "Salary")
  - `type`: ENUM('income', 'expense')
  - `UserId`: Foreign key to Users table
  - User can create their own categories

#### Transactions Table

- **Purpose**: Records all financial transactions
- **Fields**:
  - `id`: Auto-increment primary key
  - `title`: Transaction description
  - `amount`: Transaction amount
  - `type`: ENUM('income', 'expense')
  - `date`: Transaction date
  - `note`: Optional additional notes
  - `UserId`: Foreign key to Users
  - `CategoryId`: Foreign key to Categories

#### Budgets Table

- **Purpose**: Stores budget limits and tracks spending
- **Fields**:
  - `id`: Auto-increment primary key
  - `limit`: Budget ceiling for the month
  - `spent`: Current spending in the budget period
  - `month`: Month identifier (e.g., "2024-01")
  - `UserId`: Foreign key to Users
  - `CategoryId`: Foreign key to Categories
  - Budget is set per category per month

### Relationships

- **One User to Many Categories**: Each user can create multiple categories
- **One Category to Many Transactions**: Each category can have multiple transactions
- **One User to Many Transactions**: Each user can have multiple transactions
- **One User to Many Budgets**: Each user can create multiple budgets
- **One Category to Many Budgets**: Each category can have budget limits



### Backend Architecture

#### Project Structure

```
backend/
├── src/
│   ├── app.js              # Express app setup and middleware
│   ├── server.js           # Server initialization and DB connection
│   ├── config/
│   │   └── db.js           # Database connection configuration
│   ├── models/             # Sequelize models
│   │   ├── User.js
│   │   ├── Category.js
│   │   ├── Transaction.js
│   │   └── Budget.js
│   ├── controllers/        # Business logic
│   │   ├── authController.js
│   │   ├── transactionController.js
│   │   ├── budgetController.js
│   │   ├── categoryController.js
│   │   └── dashboardController.js
│   ├── routes/             # API route definitions
│   │   ├── authRoutes.js
│   │   ├── transactionRoutes.js
│   │   ├── budgetRoutes.js
│   │   ├── categoryRoutes.js
│   │   └── dashboardRoutes.js
│   └── middleware/
│       └── authMiddleware.js # JWT authentication middleware
├── package.json
└── .env                    # Environment variables
```



## Setup Instructions

### Prerequisites

Ensure you have the following installed:

- Node.js (v16 or higher)
- npm or yarn package manager
- MySQL (v8.0 or higher)
- Git

### Database Setup

1. **Create MySQL Database**

```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE finance_tracker;


2. **Configure Backend Environment Variables**

Create `.env` file in the `backend` directory:

```env

# Server Configuration
PORT=5000

# Database Configuration
DB_HOST=localhost
DB_PORT=3307/3306
DB_NAME=finance_tracker
DB_USER=root
DB_PASSWORD=your_mysql_password

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production



### Backend Setup

1. **Navigate to Backend Directory**

```bash
cd backend
```

2. **Install Dependencies**

```bash
npm install
```

3. **Run Database Migrations**

```bash
# Database will be created automatically on server start
npm run dev
```

The server will:

- Connect to MySQL database
- Sync models with database
- Start on port 5000

4. **Verify Backend is Running**

```
MySQL Connected
Database Synced
Server running on port 5000
```

### Frontend Setup

1. **Navigate to Frontend Directory**

```bash
cd frontend
```

2. **Install Dependencies**

```bash
npm install
```

3. **Configure Environment Variables**

Create `.env` file in the `frontend` directory:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

4. **Run Development Server**

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Running Both Services

#### Option 1: Using Separate Terminal Windows

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```



## Project Structure

```
Finance Tracking Application/
├── backend/
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── budgetController.js
│   │   │   ├── categoryController.js
│   │   │   ├── dashboardController.js
│   │   │   └── transactionController.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   ├── models/
│   │   │   ├── Budget.js
│   │   │   ├── Category.js
│   │   │   ├── Transaction.js
│   │   │   └── User.js
│   │   └── routes/
│   │       ├── authRoutes.js
│   │       ├── budgetRoutes.js
│   │       ├── categoryRoutes.js
│   │       ├── dashboardRoutes.js
│   │       └── transactionRoutes.js
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   ├── charts/
│   │   │   ├── forms/
│   │   │   ├── layout/
│   │   │   ├── tables/
│   │   │   └── ui/
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   │   ├── useAsync.js
│   │   │   └── useAuth.js
│   │   ├── layouts/
│   │   │   └── DashboardLayout.jsx
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── budgets/
│   │   │   ├── categories/
│   │   │   ├── dashboard/
│   │   │   ├── profile/
│   │   │   ├── transactions/
│   │   │   └── NotFound.jsx
│   │   ├── routes/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── services/
│   │   │   └── apiService.js
│   │   └── utils/
│   │       └── format.js
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.cjs
│   ├── postcss.config.cjs
│   ├── index.html
│   ├── .env
│   └── .gitignore
│
└── README.md
```

---

## Technology Stack

### Frontend

- React 18 - UI library
- Vite - Build tool
- React Router - Client-side routing
- Tailwind CSS - Styling
- Recharts - Data visualization
- React Hook Form - Form handling
- Zod - Schema validation
- Axios - HTTP client
- Lucide React - Icon library

### Backend

- Node.js - JavaScript runtime
- Express.js - Web framework
- Sequelize - ORM
- MySQL - Database
- JWT - Authentication
- Bcryptjs - Password hashing
- CORS - Cross-origin support
- Morgan - Request logging

---




