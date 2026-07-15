const express = require("express");
const router = express.Router();
const { getDepts, getDeptById, getCoursesOfferedByDept,getFacultiesOfDept, getStudentsOfDept, addDept, updateDept, deleteDept } = require("../controllers/deptControllers");

router.get("/", getDepts);

router.get("/:id", getDeptById);

router.get("/:id/courses", getCoursesOfferedByDept);

router.get("/:id/faculties", getFacultiesOfDept);

router.get("/:id/students", getStudentsOfDept); //not students who are taking a mechanical course.

router.post("/", addDept);

router.put("/:id", updateDept);

router.delete("/:id", deleteDept);

module.exports = router;