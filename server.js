const express = require("express");
const mysql = require("mysql2/promise"); //dont use mysql2 alone.
const { initialiseDB } = require("./db/database");

const studentRouter = require("./routes/studentRoutes");
const facultyRouter = require("./routes/facultyRoutes");
const courseRouter = require("./routes/courseRoutes");
const deptRouter = require("./routes/deptRoutes");

const app = express();
const PORT = 8000;

app.use(express.json());
app.use("/students", studentRouter); //this tells: if url starts with /students, then use this router
app.use("/faculties", facultyRouter);
app.use("/courses", courseRouter);
app.use("/departments", deptRouter);

async function startServer(){
    try{
        console.log("Connecting to database...");
        await initialiseDB();
        console.log("Connected to DB!");
        app.listen(PORT, ()=>{
            console.log(`Server is listening at port ${PORT}...`);
        });
    } catch(err) {
        console.log(`Fatal error: Failed to start server: ${err}`);
        process.exit(1);
    }
}

startServer();

app.get("/", (req, res)=>{
    const obj = {"message": "Welcome to Campus hub!"};
    res.json(obj);
});