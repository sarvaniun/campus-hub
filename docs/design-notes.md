# Campus Hub v0.1

> Note: This document contains the initial planning notes and design decisions made before implementing the project. The primary project documentation is available in the root `README.md`.

## Purpose
A REST API that manages students, courses, and faculties, and departments.

## Operations

**Student :**  
GET /students - gives details of all students  
GET /students/:id - gives details of a particular student  
POST /students  
PUT /students/:id   
DELETE /students/:id  
GET /students/:id/courses

**Faculty :**  
GET /faculties - gives details of all faculties members  
GET /faculties/:id - gives details of a particular faculties  
POST /faculties  
PUT /faculties/:id  
DELETE /faculties/:id  
GET /faculties/:id/courses (because each faculty may teach multiple courses)

**Department :**  
GET /departments (get all departments)  
GET /departments/:id (get a particular departments)  
GET courses offered by departments (GET /departments/:id/courses)  
GET faculties belonging to this departments (GET /departments/:id/faculties)  
GET students belonging to the department (GET /departments/:id/students)  
POST /departments (new departments creation)  
PUT /departments/:id (edit a specific departments's details)  
DELETE /departments/:id (delete a specific departments)  

**Course :**  
GET /courses - gets all courses  
GET /courses/:id - get course details of a specific course  
GET /courses/:id/faculties - get all faculties who take that particular course  
GET /courses/:id/students - get all students enrolled in that particular course  
POST /courses  
PUT /courses/:id  
DELETE /courses/:id  

## Tables

1. student
- student_id (pk)
- student_name
- student_phno
- student_email
- student_cgpa
- dept_id (fk)
- semester_no

2. faculty
- faculty_id (pk)
- faculty_name
- faculty_email
- faculty_phno
- dept_id (fk)

3. course
- course_id (pk)
- course_name
- course_credits
- dept_id (fk)

4. department
- dept_id (pk)
- dept_name

5. student_enrollment
- student id (fk)
- course id (fk)
- semester_no
- grade
- primary key(student_id, course_id, semester_no)

6. faculty_enrollment
- faculty_id (fk)
- course_id (fk)
- primary key(faculty_id, course_id)

### Design assumptions

1. Each student has exactly one phone number, and each student doesn't have to have a unique phone number.

2. Each faculty has a single unique phone number.

3. Each faculty has a unique email address.

4. Course name is always unique.

5. A faculty can teach multiple courses.

6. Each student belongs to a department, but can enroll in courses provided by any department.

7. Each faculty belongs to a department, but can teach courses only provided by their department.

8. Each course is offered only by a single department.
