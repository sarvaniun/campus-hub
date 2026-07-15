const express = require("express");
const router = express.Router();
const faculty_api = require("../controllers/facultyControllers");

router.get("/", faculty_api.getFaculties);

router.get("/:id", faculty_api.getFacultyById);

router.get("/:id/courses", faculty_api.getCoursesTaughtByFaculty);

router.post("/", faculty_api.addFaculty);

router.put("/:id", faculty_api.updateFaculty);

router.delete("/:id", faculty_api.deleteFaculty);

module.exports = router;