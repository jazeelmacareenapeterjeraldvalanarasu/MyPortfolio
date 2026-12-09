
# Jazeel Macareena Portfolio — Assignment 3

## Full-Stack Portfolio Application

A full-stack personal portfolio application developed for COMP229 – Web Application Development, Assignment 3.

The application integrates a React frontend with a Node.js, Express.js, and MongoDB backend. It includes user authentication, role-based access control, protected admin functionality, contact management, education management, and project management.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- React Router
- React Hooks and State Management

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Main Features

### Public Portfolio
- Responsive portfolio homepage
- Projects and portfolio showcase
- Education and qualification records
- Contact form with backend integration

### User Authentication
- User registration (Signup)
- User login (Signin)
- JWT-based authentication
- User and Admin roles
- Protected routes
- Role-based access control

### Admin Dashboard
Administrators can manage:

- Projects: Create, Read, Update, and Delete
- Education: Create, Read, Update, and Delete
- Contacts: View, Read, Update, and Delete submissions

Regular users can access public portfolio information but cannot access administrator functionality.

## Backend and Database Integration

The application uses Express.js REST APIs to connect the React frontend with MongoDB.

Portfolio information and contact form submissions are stored in the database.

## API Endpoints

| Resource | Endpoint |
|---|---|
| Contacts | `/api/contacts` |
| Projects | `/api/projects` |
| Qualifications | `/api/qualifications` |
| Users | `/api/users` |
| Authentication | `/api/auth` |
| Protected Route | `/api/protected` |

### Authentication Routes

- `POST /api/auth/signin` – User login
- `GET /api/auth/signout` – User logout

Protected API requests use JWT authentication.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or local MongoDB installation

### 1. Clone the Repository

```bash
git clone https://github.com/JazeelMacareena/MyPortfolio.git
cd MyPortfolio
```

### 2. Install Dependencies

```bash
npm install
npm install --prefix client
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

Configure the following variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
ADMIN_NAME=your_admin_name
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_secure_admin_password
```

Use your own private credentials. Do not upload `.env` to GitHub.

### 4. Create the Admin Account

```bash
npm run seed:admin
```

This creates or updates the administrator account in MongoDB.

### 5. Start the Application

```bash
npm run dev
```

### Application URLs

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## GitHub Repository

https://github.com/JazeelMacareena/MyPortfolio

## Assignment Information

**Course:** COMP229 – Web Application Development

**Assignment:** Assignment 3

**Project:** Full-Stack Portfolio Application

**Student:** Jazeel Macareena Peter Jerald Valan Arasu
