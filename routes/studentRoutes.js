const express = require("express");
const router = express.Router();
const student_api = require("../controllers/studentControllers");

router.get("/", student_api.getStudents);

router.get("/:id", student_api.getStudentById);

router.get("/:id/courses", student_api.getStudentCoursesById);

router.post("/", student_api.addStudent);

router.put("/:id", student_api.updateStudent);

router.delete("/:id", student_api.deleteStudent);

//router is just another js object, that's it!
module.exports = router; //since your server should be able to connect to these routes when a request arrives.