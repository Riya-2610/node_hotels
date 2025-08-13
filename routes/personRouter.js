import express from "express";
import { db } from "../db.js";

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { name, age, work, mobile, email, address, salary } = req.body;
        const sql = "INSERT INTO person(name, age, work, mobile, email, address, salary) VALUES (?, ?, ?, ?, ?, ?, ?)";
        const [result] = await db.query(sql, [name, age, work, mobile, email, address, salary]);
        res.status(201).json({ message: "Person added successfully" });
    } catch (error) {
        console.log("Database error", error.message);
        res.status(500).json({ error: "Database error" });
    }
});

router.get('/', async (req, res) => {
    try {
        const sql = "SELECT * FROM person";
        const [result] = await db.query(sql);
        res.status(200).json(result);
    } catch (error) {
        console.log("Database error:", error.message);
        res.status(500).json({ error: "Database error" });
    }
});

router.get('/:worktyp', async (req, res) => {
    try {
        const work = req.params.worktyp.trim().toLowerCase();

        if (work === 'chef' || work === 'manager') {
            const sql = 'SELECT * FROM person WHERE work = ?';
            const [result] = await db.query(sql, [work]);
            return res.status(200).json(result);
        } else {
            return res.status(400).json({ error: "Invalid work type" });
        }
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});

router.put('/:id',async(req,res)=>{
    try {
        const id=req.params.id;
        const {name,age,work,mobile,email,address,salary}=req.body;
        const sql='update  person set name=?,age=?,work=?,mobile=?,email=?,address=?,salary=? where id=?';
        
        const [result]=await db.query(sql,[name,age,work,mobile,email,address,salary,id]);
        res.status(200).json(result);

    } catch (error) {
        console.log(error);
        
        res.status(400).send("Internal server Error",error);
        
    }
})

router.delete('/:id',async(req,res)=>{
    try {
        const id=req.params.id;
        const sql="delete from person where id=?";
        const [result]=await db.query(sql,[id]);
        res.status(200).send("Deleted");
    } catch (error) {
                res.status(400).send("Internal server Error",error);

        
    }
})

export default router;
