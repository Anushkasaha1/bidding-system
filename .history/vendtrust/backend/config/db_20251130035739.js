// DB config
const mysql = require("mysql2/promise");

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "anu4321@",          // your MySQL password
    database: "vendtrust", // your database name
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = db;
