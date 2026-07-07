# Feature Flag Management System

A multi-tenant Feature Flag Management System built using React, Node.js, Express.js, and MySQL.

The application allows a Super Admin to manage organizations, Organization Admins to manage feature flags for their organizations, and End Users to verify whether a feature is enabled for a specific organization.

---

## Features

### Super Admin

- Register and login
- Create organizations
- View all organizations
- Update organization details
- Delete organizations

### Organization Admin

- Login
- Create feature flags
- Enable or disable feature flags
- Update existing feature flags
- Delete feature flags
- View all features for the organization

### End User

- Select an organization
- Check whether a feature is enabled
- Receive appropriate responses for:
  - Feature Enabled
  - Feature Disabled
  - Feature Not Found
  - Organization Not Found

---

## Tech Stack

### Frontend

- React.js
- Bootstrap 5
- Axios
- React Router DOM
- SweetAlert2
- Font Awesome

### Backend

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT Authentication
- bcrypt

---

## Project Structure

```
feature-flag-system/

│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── routes/
    │   ├── utils/
    │   └── common/
    └── public/
```

---

## Authentication

The application uses JWT-based authentication.

Two roles are supported:

- SUPER_ADMIN
- ADMIN

Protected routes ensure users can only access the modules assigned to their role.

---

## API Endpoints

### Authentication

```
POST /api/auth/signup
POST /api/auth/admin/login
POST /api/auth/super-admin/login
```

### Organizations

```
GET    /api/organizations
GET    /api/organizations/public
POST   /api/organizations
PUT    /api/organizations/:id
DELETE /api/organizations/:id
```

### Features

```
GET    /api/features
POST   /api/features
PUT    /api/features/:id
DELETE /api/features/:id
POST   /api/features/check
```

---

## Installation

### Clone the repository

```
git clone <repository-url>
```

### Backend

```
cd backend

npm install

npm run dev
```

### Frontend

```
cd frontend

npm install

npm start
```

---

## Environment Variables

Create a `.env` file inside the backend folder.

```
PORT=5000

DB_HOST=localhost
DB_PORT=3306
DB_NAME=feature_flag_db
DB_USER=root
DB_PASSWORD=your_password

JWT_SECRET=your_secret_key
```

---

## Validation

The application includes both frontend and backend validation.

Examples include:

- Required field validation
- Empty input validation
- Duplicate organization validation
- Duplicate feature validation
- JWT authentication
- Protected routes

---

## Future Improvements

- Search and filtering
- Pagination
- Audit logs
- Role-based permissions
- Feature usage analytics
- Docker support
- Unit and integration testing

---

## Author

**Selvassuben S**

Full Stack Developer

Tech Stack:
React.js • Node.js • Express.js • MySQL • JavaScript • AWS

```
