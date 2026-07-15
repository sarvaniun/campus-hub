const {pool} = require("../db/database");

async function getFaculties(req, res){
    try{
        const [rows] = await pool.query("SELECT * from faculty");
        res.json(rows);
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function getFacultyById(req, res){
    try {
        const [rows] = await pool.query("SELECT * from faculty WHERE faculty_id = ?",[req.params.id]);
        if(rows.length == 0){
            res.status(404).json({message: "404 Faculty Not found"});
            return;
        }
        res.json(rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({message: error.message});
    }
}

async function getCoursesTaughtByFaculty(req, res){
    try{
        const [testrows] = await pool.query("SELECT * from faculty WHERE faculty_id = ?", [req.params.id]);
        if(testrows.length == 0){
            res.status(404).json({message: `Faculty ${req.params.id} not found`});
            return;
        }
        const [rows] = await pool.query("SELECT c.course_id, c.course_name, c.course_credits from course as c join faculty_enrollment as fe on c.course_id = fe.course_id WHERE fe.faculty_id = ?", [req.params.id]);
        if(rows.length == 0){
            res.json({message: `Faculty ${req.params.id} doesn't take any courses yet.`});
            return;
        }
        res.json(rows);
    } catch(err){
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function addFaculty(req, res){
    try{
        await pool.query("INSERT INTO faculty (faculty_id, faculty_name, faculty_email, faculty_phno, dept_id) VALUES (?, ?, ?, ?, ?)", [req.body.faculty_id, req.body.faculty_name, req.body.faculty_email, req.body.faculty_phno, req.body.dept_id]);
        res.status(201).json({message: "Added new faculty member."});
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function updateFaculty(req, res){
    let connection;
    try{
        connection = await pool.getConnection();
        await connection.beginTransaction();
        //update the faculty_enrollment first
        if(req.body.faculty_id != req.params.id){
            //invalid request, so 400 status code
            connection.rollback();
            res.status(400).json({message: `Faculty ID is not matching in the payload.\nExpected: ${req.params.id}, Got: ${req.body.student_id}`});
            return;
        }
        const [result] = await connection.query("UPDATE faculty SET faculty_id = ?, faculty_name = ?, faculty_email = ?, faculty_phno = ?, dept_id = ? WHERE faculty_id = ?", [req.body.faculty_id, req.body.faculty_name, req.body.faculty_email, req.body.faculty_phno, req.body.dept_id, req.params.id]);
        if(result.affectedRows == 0){
            connection.rollback();
            res.status(404).json({message: `Faculty ${req.params.id} not found`});
            return;
        }
        await connection.commit();
        res.json({message: `Faculty ${req.params.id} updated successfully.`});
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

async function deleteFaculty(req, res){
    let connection;
    try{
        connection = await pool.getConnection();
        await connection.beginTransaction();
        //delete faculty enrollment first.
        const [result] = await connection.query("DELETE from faculty WHERE faculty_id = ?", [req.params.id]);
        if(result.affectedRows == 0){
            res.status(404).json({message: `Faculty ${req.params.id} not found`});
            return;
        }
        await connection.commit();
        res.json({message: `Faculty ${req.params.id} deleted successfully.`});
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
    getFaculties,
    getFacultyById,
    getCoursesTaughtByFaculty,
    addFaculty,
    updateFaculty, 
    deleteFaculty
}