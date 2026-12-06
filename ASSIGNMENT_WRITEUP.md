# Assignment 6 – REST API Development with MongoDB and Postman

## Title
Student Management RESTful Web Service using Node.js, Express.js and MongoDB

## Problem statement
Design and develop a RESTful web service using Node.js, Express.js and MongoDB to perform CRUD (Create, Read, Update and Delete) operations on application data. Test all API endpoints using Postman and deploy the API on a cloud platform.

## Objectives
1. Understand REST API design and HTTP methods.
2. Build a backend application using Node.js and Express.js.
3. Connect an application to MongoDB using Mongoose.
4. Define a schema and validate data before saving it.
5. Implement CRUD operations with appropriate HTTP status codes.
6. Test API requests and responses using Postman.
7. Handle invalid requests and database errors.
8. Deploy the backend service on Render.

## Tools and technologies
- **Node.js:** JavaScript runtime used to execute the backend.
- **Express.js:** Framework used to define routes and middleware.
- **MongoDB Atlas:** Cloud-hosted NoSQL database used to store student records.
- **Mongoose:** ODM used to create the Student schema, interact with MongoDB and validate data.
- **Postman:** Tool used to send HTTP requests and verify responses.
- **Render:** Cloud platform used to host the Node.js web service.

## Application description
The application is a Student Management API. Each student record contains a name, email address, department, academic year and CGPA. The API supports creating a student, retrieving all students, retrieving one student by ID, updating a student, and deleting a student.

## REST API endpoints

| Function | HTTP method | Endpoint | Expected status |
|---|---|---|---|
| Create a student | POST | `/api/students` | 201 Created |
| Retrieve all students | GET | `/api/students` | 200 OK |
| Retrieve one student | GET | `/api/students/:id` | 200 OK |
| Update a complete student record | PUT | `/api/students/:id` | 200 OK |
| Partially update a student | PATCH | `/api/students/:id` | 200 OK |
| Delete a student | DELETE | `/api/students/:id` | 200 OK |

## Mongoose schema and validation
The Student schema contains:

| Field | Data type | Rules |
|---|---|---|
| name | String | Required, trimmed, 2–80 characters |
| email | String | Required, valid format, unique, stored in lowercase |
| department | String | Required; must be a supported department |
| year | Number | Required; integer from 1 to 4 |
| cgpa | Number | Required; range from 0 to 10 |

The schema uses timestamps to maintain `createdAt` and `updatedAt` fields. The email field is unique to prevent duplicate student records.

## CRUD operation flow
1. The client sends an HTTP request to an Express route.
2. Express middleware parses and validates the request.
3. The controller performs the required operation through the Mongoose Student model.
4. Mongoose communicates with MongoDB Atlas.
5. The API sends a JSON response with a suitable HTTP status code.

## Error handling
The service uses centralized error middleware. It handles request-validation errors, invalid MongoDB IDs, missing student records, duplicate email addresses, Mongoose schema errors, malformed JSON, unknown routes and unexpected server errors. Error responses use a consistent JSON structure with `success: false`, a message and optional validation details.

## Postman testing plan
Import the files in the `postman/` directory into Postman. Run the included collection in order:

1. Create student – verifies `201 Created` and saves the new student ID.
2. Get all students – verifies `200 OK`, records and pagination information.
3. Get student by ID – verifies that the saved ID returns the correct record.
4. Update student – verifies `200 OK` and the updated CGPA.
5. Delete student – verifies `200 OK` and the confirmation message.
6. Get deleted student – verifies `404 Not Found`.
7. Invalid CGPA – verifies `400 Bad Request` and validation details.
8. Health check – verifies the API is running and MongoDB is connected.

**Evidence to capture before submission:** screenshots of the Postman response and status for the create, retrieve, update, delete and invalid-data requests. Screenshots must be captured from the student's own running/deployed instance; do not use fabricated screenshots.

## Cloud deployment
The project includes `render.yaml` to define a Render Node.js web service. The Blueprint configures the install/build command, start command, Singapore region, free service plan, health-check route and production environment. The MongoDB connection string is supplied privately as the `MONGODB_URI` environment variable and is not committed to the repository.

After deployment, test the `/health` path and import the same Postman collection with `baseUrl` changed to the Render service URL.

## Conclusion
The Student Management REST API demonstrates REST principles and CRUD operations using Node.js, Express.js, MongoDB and Mongoose. It validates application data, handles errors consistently, and can be tested using Postman. The Render Blueprint makes the service ready for cloud deployment while keeping database credentials outside the source code.
