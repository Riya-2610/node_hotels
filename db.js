import mysql from "mysql2/promise";
export const db=await mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"mysql_db"
})

db.connect((err)=>{
    if(err)
        console.log("Mysql Not Connected..",err);
    else
        console.log("Mysql Connected..");
        
})

