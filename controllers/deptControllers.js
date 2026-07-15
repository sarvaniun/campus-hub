const { pool } = require("../db/database");

async function getDepts(req, res){
    try{
        const [rows] = await pool.query("SELECT * from department");
        res.json(rows);
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function getDeptById(req, res){
    try{
        const [rows] = await pool.query("SELECT * from department WHERE dept_id = ?", [req.params.id]);
        if(rows.length == 0){
            res.status(404).json({message: `404 Department not found`});
            return;
        }
        res.json(rows[0]);
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function getCoursesOfferedByDept(req, res){
    try{
        const [dept] = await pool.query("SELECT * from department WHERE dept_id = ?", [req.params.id]);
        if(dept.length == 0){
            res.status(404).json({message: `404 Department not found`});
            return;
        }
        const [rows] = await pool.query("SELECT course_id, course_name, course_credits from course WHERE dept_id = ?", [req.params.id]);
        res.json(rows);
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function getFacultiesOfDept(req, res){
    try{
        const [dept] = await pool.query("SELECT * from department WHERE dept_id = ?", [req.params.id]);
        if(dept.length == 0){
            res.status(404).json({message: `404 Department not found`});
            return;
        }
        const [rows] = await pool.query("SELECT faculty_id, faculty_name, faculty_phno, faculty_email from faculty WHERE dept_id = ?", [req.params.id]);
        res.json(rows);
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function getStudentsOfDept(req, res){
    try{
        const [dept] = await pool.query("SELECT * from department WHERE dept_id = ?", [req.params.id]);
        if(dept.length == 0){
            res.status(404).json({message: `404 Department not found`});
            return;
        }
        const [rows] = await pool.query("SELECT student_id, student_name, student_email, student_phno from student WHERE dept_id = ?", [req.params.id]);
        res.json(rows);
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function addDept(req, res){
    try{
        await pool.query("INSERT INTO department (dept_id, dept_name) VALUES (?, ?)", [req.body.dept_id, req.body.dept_name]);
        res.status(201).json({message: "Added new department successfully"});
    } catch(err) {
        console.error(err);
        res.status(500).json({message: err.message});
    }
}

async function updateDept(req, res){
    let connection;
    try{
        connection = await pool.getConnection();
        await connection.beginTransaction();
        //update student, course, faculty first
        //now update dept in department table
        const [result] = await connection.query("UPDATE department SET dept_id = ?, dept_name = ? WHERE dept_id = ?", [req.body.dept_id, req.body.dept_name, req.params.id]);
        if(result.affectedRows == 0){
            connection.rollback();
            res.status(404).json({message: `404 Department not found`});
            return;
        }
        await connection.commit();
        res.json({message: `Department updated successfully.`});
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

async function deleteDept(req, res){
    let connection;
    try{
        connection = await pool.getConnection();
        await connection.beginTransaction();
        const [result] = await connection.query("DELETE from department WHERE dept_id = ?", [req.params.id]);
        if(result.affectedRows == 0){
            connection.rollback();
            res.status(404).json({message: "404 Department not found"});
            return;
        }
        await connection.commit();
        res.json({message: "Department deleted successfully"});
    } catch(err) {
        if(connection){
            await connection.rollback();
        }
        console.error(err);
        res.status(500).json({message: err.message});
    } finally {
        if(connection) {
            connection.release();
        }
    }
}

module.exports = {
    getDepts,
    getDeptById,
    getCoursesOfferedByDept,
    getFacultiesOfDept,
    getStudentsOfDept,
    addDept,
    updateDept,
    deleteDept
};