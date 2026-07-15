const { pool } = require("../db/database");

async function getStudents(req, res){
    try{
        const [rows] = await pool.query("SELECT * from student");
        res.json(rows);
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function getStudentById(req, res){
    const id = req.params.id;
    try {
        const [rows] = await pool.query("SELECT * from student WHERE student_id = ?", [id]);
        if(rows.length == 0){
            res.status(404).json({message:"404 Student Not Found"});
            return;
        } 
        res.json(rows[0]); //automatically ends the response, .write() doesn't.
    } catch (err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function addStudent(req, res){
    const new_student = req.body;
    try {
        await pool.query("INSERT INTO student VALUES (?, ?, ?, ?, ?, ?, ?)", 
            [new_student.student_id, new_student.student_name, new_student.student_phno, new_student.student_email, new_student.student_cgpa, new_student.dept_id, new_student.semester_no]);
        res.status(201).json({message: "New student added."});
    } catch (err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function updateStudent(req, res){
    const id = req.params.id;
    let connection;
    try {
        connection = await pool.getConnection();
        await connection.beginTransaction();
        if(req.body.student_id != id){
            //invalid request, so 400 status code
            await connection.rollback();
            res.status(400).json({message: `Student id is not matching in the payload.\nExpected: ${id}, Got: ${req.body.student_id}`});
            return;
        }
        const [result] = await connection.query("UPDATE student SET student_name = ?, student_phno = ?, student_email = ?, semester_no = ?, student_cgpa = ?, dept_id = ? WHERE student_id = ?",
             [req.body.student_name, req.body.student_phno, req.body.student_email, req.body.semester_no, req.body.student_cgpa, req.body.dept_id, id]);
        if(result.affectedRows == 0){
            await connection.rollback();
            res.status(404).json({message: `Student ${id} not found!`});
            return;
        }
        await connection.commit(); 
        res.json({message: `Updated student ${id} successfully.`});
    } catch (err) {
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

async function deleteStudent(req, res){
    //delete is to delete a particular row, drop is to drop the entire table. 
    //drop can also be used to drop a constraint in a particular column when paired with alter.
    //drop can also be used to drop a particular column when paired with alter.
    const id = req.params.id;
    let connection;
    try{
        connection = await pool.getConnection();
        await connection.beginTransaction();
        //delete student enrollment first
        const [result] = await connection.query("DELETE from student WHERE student_id = ?", [id]);
        if(result.affectedRows == 0){
            await connection.rollback();
            res.status(404).json({message: `Student ${id} not found!`});
            return;
        }
        await connection.commit();
        res.json({message: `Deleted student ${id} successfully.`});
    } catch (err) {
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

async function getStudentCoursesById(req, res){
    try{
        const [testrows] = await pool.query("SELECT * from student WHERE student_id=?",[req.params.id]);
        if(testrows.length == 0){
            res.status(404).json({message: `Student ${req.params.id} not found!`});
            return;
        }
        const [rows] = await pool.query("SELECT c.course_id, c.course_name, c.course_credits, e.semester_no, e.grade from course as c join student_enrollment as e on c.course_id = e.course_id where e.student_id = ?", [req.params.id]);
        if(rows.length == 0){
            res.status(404).json({"message":`Student ${req.params.id} is not enrolled in any course.`});
            return;
        }
        res.json(rows);
    } catch (err){
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

module.exports = {
    getStudents,
    getStudentById,
    getStudentCoursesById,
    addStudent,
    updateStudent, 
    deleteStudent
};