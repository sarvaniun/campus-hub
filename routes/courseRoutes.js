const express = require("express");
const router = express.Router();
const { getCourses, getCourseById, getCourseInstructors, getCourseStudents, addCourse, updateCourse, deleteCourse} = require("../controllers/courseControllers");

router.get("/", getCourses);

router.get("/:id", getCourseById);

router.get("/:id/faculties", getCourseInstructors);

router.get("/:id/students", getCourseStudents);

router.post("/", addCourse);

router.put("/:id", updateCourse);

router.delete("/:id", deleteCourse);

module.exports = router;