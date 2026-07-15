const { pool } = require("../db/database");

async function getCourses(req, res){
    try{
        const [rows] = await pool.query("SELECT * from course");
        res.json(rows);
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function getCourseById(req, res){
    try{
        const [rows] = await pool.query("SELECT * from course WHERE course_id = ?", [req.params.id]);
        if(rows.length == 0){
            res.status(404).json({message: `Course ${req.params.id} not found`});
            return;
        }
        res.json(rows[0]);
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function getCourseInstructors(req, res){
    // GET /courses/:id/faculties
    try{
        const [course_rows] = await pool.query("SELECT * from course WHERE course_id = ?", [req.params.id]);
        if(course_rows.length == 0){
            res.status(404).json({message: `Course ${req.params.id} not found`});
            return;
        }
        const [rows] = await pool.query("SELECT f.faculty_id, f.faculty_name, f.faculty_phno, f.faculty_email from faculty as f join faculty_enrollment as fe on f.faculty_id = fe.faculty_id WHERE fe.course_id = ?", [req.params.id]);
        res.json(rows);
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function getCourseStudents(req, res){
    try{
        const [course_rows] = await pool.query("SELECT * from course WHERE course_id = ?", [req.params.id]);
        if(course_rows.length == 0){
            res.status(404).json({message: `Course ${req.params.id} not found`});
            return;
        }
        const [rows] = await pool.query("SELECT s.student_id, s.student_name, s.student_phno, s.student_email, s.dept_id, se.semester_no from student as s join student_enrollment as se on s.student_id = se.student_id WHERE se.course_id = ?", [req.params.id]);
        res.json(rows);
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function addCourse(req, res){
    try{
        await pool.query("INSERT INTO course (course_id, course_name, course_credits, dept_id) VALUES (?, ?, ?, ?)", [req.body.course_id, req.body.course_name, req.body.course_credits, req.body.dept_id]);
        res.status(201).json(`New Course added successfully.`);
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function updateCourse(req, res){
    // PUT /courses/:id
    let connection;
    try{
        connection = await pool.getConnection();
        await connection.beginTransaction();
        if(req.params.id != req.body.course_id){
            await connection.rollback();
            res.status(400).json({message: `Course ID is not matching in the payload.\nExpected: ${req.params.id}, Got: ${req.body.course_id}`});
            return;
        }
        //update student and faculty enrollment first
        const [result] = await connection.query("UPDATE course SET course_id = ?, course_name = ?, course_credits = ?, dept_id = ? WHERE course_id = ?", [req.body.course_id, req.body.course_name, req.body.course_credits, req.body.dept_id, req.params.id]);
        if(result.affectedRows == 0){
            await connection.rollback();
            res.status(404).json({message: `Course ${req.params.id} not found`});
            return;
        }
        await connection.commit();
        res.json({message: `Course ${req.params.id} updated successfully.`});
    } catch(err) {
        if(connection){
            await connection.rollback();
        }
        console.error(err);
        res.status(500).json({message: err.message});
    } finally {
        if(connection){
            connection.release();
        }
    }
}

async function deleteCourse(req, res){
    let connection;
    try{
        connection = await pool.getConnection();
        await connection.beginTransaction();
        const [result] = await connection.query("DELETE from course WHERE course_id = ?", [req.params.id]);
        if(result.affectedRows == 0){
            await connection.rollback();
            res.status(404).json({message: `Course ${req.params.id} not found`});
            return;
        }
        await connection.commit();
        res.json({message: `Course ${req.params.id} deleted successfully.`});
    } catch(err) {
        if(connection){
            await connection.rollback();
        }
        console.error(err);
        res.status(500).json({message: err.message});
    } finally {
        if(connection){
            connection.release();
        }
    }
}

module.exports = {
    getCourses,
    getCourseById,
    getCourseInstructors,
    getCourseStudents,
    addCourse,
    updateCourse,
    deleteCourse
};