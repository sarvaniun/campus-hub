# Campus Hub

A RESTful backend for managing a university's students, faculty, courses, and departments — built with Node.js, Express, and MySQL.

This project was built to strengthen backend development fundamentals: REST API design, relational database modeling and normalization, SQL joins, transactions, and Express.js application architecture.

> **Note:** Authentication/authorization is not yet implemented. All endpoints are currently open. JWT-based auth is planned as a future addition.

![Node.js](https://img.shields.io/badge/Node.js-24.x-green)
![Express](https://img.shields.io/badge/Express-5.x-black)
![MySQL](https://img.shields.io/badge/MySQL-8.x-blue)

---

## Features

- CRUD operations for Students, Faculty, Courses, and Departments
- Relational MySQL schema normalized to 3NF
- MySQL transactions for update/delete operations
- Connection pooling using mysql2
- Junction tables for many-to-many relationships
- Parameterized SQL queries

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **DB Driver:** `mysql2` (Promise API)
- **Environment config:** `dotenv`

---

## Project Structure

```
campus-hub/
├── server.js
├── sql_script.sql           # schema + seed data
├── db/
│   └── database.js          # MySQL connection pool + init
├── routes/
│   ├── studentRoutes.js
│   ├── facultyRoutes.js
│   ├── courseRoutes.js
│   └── deptRoutes.js
├── controllers/
│   ├── studentControllers.js
│   ├── facultyControllers.js
│   ├── courseControllers.js
│   └── deptControllers.js
├── package.json
└── .env                     # not committed — see Setup
```

The project follows a layered architecture: **routes** handle endpoint registration and delegate to **controllers**, which contain the business logic and query the database through a shared **connection pool**.

---

## Database Design

![alt text](images/image-11.png)

The schema is fully relational and normalized in 3NF, with foreign key constraints (`ON DELETE CASCADE`, `ON UPDATE CASCADE`) enforcing referential integrity, and `CHECK` constraints enforcing valid data ranges (CGPA between 0–10, semester between 1–8, valid grade values, course credits between 1–5).

### Tables

- `department`
- `student`
- `faculty`
- `course`
- `student_enrollment` (junction table)
- `faculty_enrollment` (junction table)

### Relationships

- One department → many students, faculty members, and courses
- Many students ↔ many courses (via `student_enrollment`)
- Many faculty ↔ many courses (via `faculty_enrollment`)

`student_enrollment` uses a composite primary key of `(student_id, course_id, semester_no)` rather than just `(student_id, course_id)` — this deliberately allows a student to retake the same course in a different semester with a separate grade, which the seed data reflects directly (student 101 retakes course 301 in a later semester).

Cascading deletes are handled at the database level: deleting a department automatically removes its dependent students, faculty, and courses (and their enrollments in turn), so the application layer doesn't need to manually clean up related rows.

### Normalization (3NF)

The database schema is normalized to **Third Normal Form (3NF)** to avoid storing redundant data and to keep related information in separate tables.

Some design decisions made to achieve this include:

- `student`, `faculty`, and `course` store only the `dept_id` of their department. Department information itself is stored only once in the `department` table, avoiding duplicate department names across multiple records.
- The many-to-many relationships between students and courses, and between faculty and courses, are represented using separate junction tables (`student_enrollment` and `faculty_enrollment`) instead of duplicating data in either table.
- `student_enrollment` uses a composite primary key of `(student_id, course_id, semester_no)`. This allows a student to retake the same course in a different semester while storing each attempt as a separate record with its own grade.

As a result, every table stores information about a single entity, duplicate data is minimized, and relationships between entities are maintained using foreign keys rather than repeated values.

---

## API Reference

Base URL: `http://localhost:8000`

### Students — `/students`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | Retrieve all students |
| GET | `/students/:id` | Retrieve a student by ID |
| GET | `/students/:id/courses` | Retrieve all courses a student is enrolled in |
| POST | `/students` | Add a new student |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

### Faculty — `/faculties`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/faculties` | Retrieve all faculty members |
| GET | `/faculties/:id` | Retrieve a faculty member by ID |
| GET | `/faculties/:id/courses` | Retrieve all courses taught by a faculty member |
| POST | `/faculties` | Add a new faculty member |
| PUT | `/faculties/:id` | Update a faculty member |
| DELETE | `/faculties/:id` | Delete a faculty member |

### Courses — `/courses`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/courses` | Retrieve all courses |
| GET | `/courses/:id` | Retrieve a course by ID |
| GET | `/courses/:id/students` | Retrieve all students enrolled in a course |
| GET | `/courses/:id/faculties` | Retrieve all instructors teaching a course |
| POST | `/courses` | Add a new course |
| PUT | `/courses/:id` | Update a course |
| DELETE | `/courses/:id` | Delete a course |

### Departments — `/departments`
| Method | Endpoint | Description |
|---|---|---|
| GET | `/departments` | Retrieve all departments |
| GET | `/departments/:id` | Retrieve a department by ID |
| GET | `/departments/:id/students` | Retrieve all students in a department |
| GET | `/departments/:id/faculties` | Retrieve all faculty in a department |
| GET | `/departments/:id/courses` | Retrieve all courses offered by a department |
| POST | `/departments` | Add a new department |
| PUT | `/departments/:id` | Update a department |
| DELETE | `/departments/:id` | Delete a department |

---

## Transactions

Update and delete operations run inside MySQL transactions (`beginTransaction` / `commit` / `rollback`) to keep writes atomic. Connections are acquired from the pool and released in a `finally` block on every request, whether it succeeds or fails.

`POST` (create) operations use a single query directly, since a lone insert doesn't need transactional wrapping.

---

## Error Handling

| Status Code | Meaning |
|---|---|
| 200 | Success |
| 201 | Resource created |
| 400 | Invalid request (e.g. mismatched ID between URL and body) |
| 404 | Resource not found |
| 500 | Internal server error |

Errors are returned as JSON in a consistent shape:
```json
{ "message": "Student not found" }
```

---

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Create the database first:

```sql
CREATE DATABASE campushub;
USE campushub;
```

### 3. Set up the database
Run the schema + seed script against a MySQL instance:
```bash
mysql -u <user> -p < sql_script.sql
```

### 4. Configure environment variables
Create a `.env` file in the project root:
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=campushub
```

### 5. Start the server
```bash
node server.js
```
You should see something like: 
![alt text](images/image.png)

## Screenshots

### ```GET /faculties```
![alt text](images/image-1.png)
![alt text](images/image-2.png)

### ```GET /students/101/courses```
![alt text](images/image-3.png)
![alt text](images/image-4.png)

### ```GET /departments/5/courses```
![alt text](images/image-6.png)
![alt text](images/image-5.png)

### ```GET /courses/301/students```
![alt text](images/image-7.png)
![alt text](images/image-8.png)

### ```PUT /students/101```
![alt text](images/image-9.png)
Update/delete operations execute inside MySQL transactions.

### ```GET /students/999```
![alt text](images/image-10.png)

## Concepts Practiced

- Relational Database Normalization
- REST API design
- Express routing & modular (routes/controllers) architecture
- MySQL connection pooling
- CRUD operations
- SQL joins across relational tables
- Foreign keys & cascading updates/deletes
- Transactions (commit/rollback)
- Parameterized queries (SQL injection prevention)
- HTTP status codes & consistent error responses
- Environment variable configuration

---

## Future Improvements

- JWT authentication & role-based authorization (Admin / Faculty / Student)
- Request validation middleware
- Pagination & filtering on list endpoints
- Sanitized error responses (avoid leaking raw DB error messages)
- API documentation via Swagger/OpenAPI
- Docker support

---

## Author

**Sarvani U N**  
Computer Science Undergraduate at PES University

Built as a learning project to deepen understanding of backend engineering, relational database design, and RESTful API development.