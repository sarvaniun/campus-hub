require("dotenv").config();
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER, 
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

async function initialiseDB(){
    try{
        console.log("DB Pool created!");
    } catch (err) {
        console.log("Error in initialising database : "+err);
        process.exit(1);
    }
}

module.exports = { initialiseDB, pool };