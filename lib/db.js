import mysql from "mysql2/promise";

export const db = mysql.createPool({
    host: process.env.SQLHOST,
    user: process.env.SQLUSER,
    password: process.env.SQLpassword,
    database: process.env.SQLDB
})

