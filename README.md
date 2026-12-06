# Student Management REST API

A complete RESTful backend for **Assignment 6 – REST API Development with MongoDB and Postman**. It uses Node.js, Express.js, MongoDB Atlas and Mongoose, and includes a ready-to-import Postman collection and Render Blueprint.

## Features

- CRUD operations for student records.
- Mongoose schema validation, timestamps, and unique email addresses.
- Request validation with clear `400` responses.
- Consistent JSON responses and centralized error handling (`400`, `404`, `409`, `500`).
- Pagination, searching, department/year filters, and safe sorting.
- Helmet security headers, CORS configuration, JSON body size limit, and API rate limiting.
- `/health` readiness endpoint for Render.
- Graceful shutdown and environment-based configuration.

## 1. Requirements

- Node.js 20.11 or later and npm.
- VS Code (recommended).
- A MongoDB Atlas account and database connection string.
- Postman for endpoint testing.

## 2. Set up MongoDB Atlas

1. Sign in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free cluster.
2. Under **Database Access**, create a database user and save its password securely.
3. Under **Network Access**, allow your development IP address. For a simple class deployment you can temporarily allow `0.0.0.0/0`; use stronger network restrictions for real applications.
4. Select **Connect → Drivers → Node.js** and copy the connection string.
5. Replace the username/password placeholders. Add the database name `student_management` before the query string, for example:

   `mongodb+srv://DB_USER:DB_PASSWORD@cluster.example.mongodb.net/student_management?retryWrites=true&w=majority`

   URL-encode special characters in the database user's password.

## 3. Run locally

Open a terminal inside this project directory and run:

```bash
npm install
```

Create a local environment file by copying `.env.example` to `.env` and replace `MONGODB_URI` with your Atlas connection string.

```bash
# macOS/Linux
cp .env.example .env

# Windows PowerShell
Copy-Item .env.example .env
```

Start the development server:

```bash
npm run dev
```

The API will run at `http://localhost:5000` (or the port configured in `.env`). Open `http://localhost:5000/` to see the API welcome response. Open `http://localhost:5000/health` to verify that MongoDB is connected.

Run the included schema tests with:

```bash
npm test
```

## 4. API endpoints

Base URL (local): `http://localhost:5000`

| Feature | Method | Endpoint | Success status |
|---|---|---|---|
| API information | GET | `/` | 200 |
| Health check | GET | `/health` | 200 |
| Create student | POST | `/api/students` | 201 |
| Get all students | GET | `/api/students` | 200 |
| Get one student | GET | `/api/students/:id` | 200 |
| Replace/update student | PUT | `/api/students/:id` | 200 |
| Partially update student | PATCH | `/api/students/:id` | 200 |
| Delete student | DELETE | `/api/students/:id` | 200 |

### Student fields

| Field | Type | Validation |
|---|---|---|
| `name` | String | Required, 2–80 characters |
| `email` | String | Required, valid email, unique |
| `department` | String | Computer, IT, ENTC, Mechanical, Civil, Electrical, or Other |
| `year` | Number | Required, integer from 1 to 4 |
| `cgpa` | Number | Required, from 0 to 10 |

### Create a student — POST `/api/students`

Header: `Content-Type: application/json`

```json
{
  "name": "Aarav Patil",
  "email": "aarav.patil@example.com",
  "department": "ENTC",
  "year": 2,
  "cgpa": 8.4
}
```

Expected status: `201 Created`.

### Get all students — GET `/api/students`

Optional query parameters:

- `page=1` — page number (default 1).
- `limit=10` — records per page (default 10, maximum 100).
- `search=aarav` — search name or email.
- `department=ENTC` — filter by department.
- `year=2` — filter by academic year.
- `sort=createdAt` — sort by `name`, `email`, `department`, `year`, `cgpa`, `createdAt`, or `updatedAt`.
- `order=asc` — ascending; default is descending.

Example: `/api/students?page=1&limit=5&department=ENTC&sort=cgpa&order=desc`.

### Get one student — GET `/api/students/:id`

Use the MongoDB ObjectId returned by the create/list endpoint.

### Update — PUT `/api/students/:id`

PUT expects all five fields to replace the student record. PATCH accepts one or more valid fields. For PUT, send the complete student object; for PATCH, send only the fields being changed.

### Delete — DELETE `/api/students/:id`

Returns a confirmation message when the student has been deleted.

## 5. Test using Postman

1. Open Postman.
2. Select **Import** and import `postman/Student-Management-API.postman_collection.json`.
3. Import `postman/Student-Management-API.postman_environment.json` and select **Student Management API - Local** as the active environment.
4. Keep `baseUrl` set to `http://localhost:5000` for local testing.
5. Start the Node.js API before sending requests.
6. Run the collection requests in order. The create request stores the new student's ID in a collection variable; the following get, update, and delete requests reuse it.
7. Inspect the **Test Results** tab for the status-code and response assertions. The collection also includes a validation-error case and health check.

For screenshots in the assignment, capture the successful response and status for **POST, GET all, GET by ID, PUT, and DELETE**, plus the validation-error response. Do not use real personal student data in screenshots.

## 6. Deploy to Render

This repository contains `render.yaml` (a Render Blueprint). After pushing the project to a GitHub repository (create an empty repository first, then run these commands from this project folder and replace the URL with your own repository URL):

```bash
git init
git add .
git commit -m "Build Student Management REST API"
git branch -M main
git remote add origin https://github.com/<your-username>/student-management-api.git
git push -u origin main
```

Then deploy the Blueprint:

1. Sign in to [Render](https://dashboard.render.com/).
2. Choose **New → Blueprint** and connect/select the GitHub repository containing this project.
3. Render reads `render.yaml` and proposes a Node web service named `student-management-api`.
4. During Blueprint setup, provide the `MONGODB_URI` secret when prompted. The value is marked `sync: false`, so it is not stored in this YAML file.
5. Apply the Blueprint and wait for the build and deployment to finish.
6. Open the service's `https://<your-service>.onrender.com/health` endpoint. A healthy response includes `"database": "connected"`.
7. In Postman, change `baseUrl` to `https://<your-service>.onrender.com` and rerun the collection against the deployed API.

The Blueprint uses Render's free web-service plan and the Singapore region. Free services may spin down after inactivity; the first request after idle time can take longer. Render's service settings show the live URL and deploy logs.

**MongoDB Atlas network access:** ensure the Atlas IP access list permits connections from the deployed service. For a classroom/demo app, `0.0.0.0/0` is the simplest setup; for production, use a more restrictive network strategy where supported. Never commit `.env` or expose your database password.

## 7. Render environment variables

| Key | Value |
|---|---|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | Your private MongoDB Atlas connection string |

Render automatically provides `PORT`; the server binds to `0.0.0.0` and uses this value.

## 8. Suggested assignment explanation

This project implements a RESTful Student Management Web Service. Node.js runs the backend, Express.js defines HTTP routes, MongoDB stores student records, and Mongoose defines the Student schema and performs validation. The API exposes POST, GET, PUT/PATCH, and DELETE methods to create, retrieve, update, and remove students. Express middleware validates request data and handles errors in a consistent JSON format. Postman is used to verify each endpoint and check response status codes. The service includes a health endpoint and can be deployed to Render using the included Blueprint configuration.

## Project structure

```text
student-management-api/
├── postman/
│   ├── Student-Management-API.postman_collection.json
│   └── Student-Management-API.postman_environment.json
├── src/
│   ├── config/db.js
│   ├── controllers/studentController.js
│   ├── middleware/
│   ├── models/Student.js
│   ├── routes/studentRoutes.js
│   ├── validators/studentValidators.js
│   ├── app.js
│   └── server.js
├── tests/validators.test.js
├── .env.example
├── .gitignore
├── package.json
├── render.yaml
└── README.md
```
