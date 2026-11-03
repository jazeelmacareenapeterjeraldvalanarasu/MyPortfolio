# Jazeel Macareena Portfolio — Assignment 2

React + Vite frontend with an Express/Mongoose backend and JWT authentication.

## Prerequisites
- Node.js (LTS)
- MongoDB local installation or MongoDB Atlas account

## Setup
1. Copy `.env.example` to `.env`.
2. Set `MONGO_URI` to your MongoDB connection string and replace `JWT_SECRET` with a long random secret.
3. Install dependencies from the project root and client folder:

```bash
npm install
npm install --prefix client
```

## Run
From the project root:

```bash
npm run dev
```

- React/Vite: http://localhost:5173
- Express API: http://localhost:3000

The Vite development proxy forwards `/api/*` requests to Express on port 3000.

## Build frontend
```bash
npm run build
```

## API routes
| Resource | Base endpoint |
|---|---|
| Contacts | `/api/contacts` |
| Projects | `/api/projects` |
| Qualifications | `/api/qualifications` |
| Users | `/api/users` |
| Authentication | `/api/auth` |
| Protected test endpoint | `/api/protected` |

For Contacts, Projects, Qualifications, and Users:
- `GET /api/<resource>` — list all
- `POST /api/<resource>` — create
- `GET /api/<resource>/:id` — retrieve one
- `PUT /api/<resource>/:id` — update
- `DELETE /api/<resource>/:id` — delete one
- `DELETE /api/<resource>` — delete all

Authentication:
- `POST /api/auth/signin` — sign in and receive a JWT
- `POST /api/auth/signout` — requires `Authorization: Bearer <token>`
- `GET /api/protected` — requires `Authorization: Bearer <token>`

## Contact form payload
```json
{
  "firstname": "Jazeel",
  "lastname": "Macareena",
  "email": "jazeel@example.com",
  "phone": "+1 000 000 0000",
  "message": "Hello!"
}
```

The contact form sends data to `/api/contacts` and reports API errors instead of silently claiming that a localStorage save succeeded.

## Submission notes
Do not include `.env`, `node_modules`, `.git`, or build output in the submitted source ZIP. Add MongoDB/API testing screenshots to your assignment document as required by your instructor.
