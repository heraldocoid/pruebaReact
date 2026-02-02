import mysql from "mysql2"

export const db = await mysql.createConnection({
    host: "localhost",
    user: "api_user",
    password: "Heraldo_1994",
    database: "social"

});