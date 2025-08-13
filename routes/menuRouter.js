import express from "express";
import { db } from "../db.js";

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const sql = "SELECT * FROM menu";
        const [result] = await db.query(sql);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).send(error);
    }
});

router.post('/', async (req, res) => {
    try {
        const { name, price, taste, ingredients, numsale } = req.body;
        const ingredientsStr = JSON.stringify(ingredients);
        const sql = "INSERT INTO menu(name, price, taste, ingredients, numsale) VALUES (?, ?, ?, ?, ?)";
        const [result] = await db.query(sql, [name, price, taste, ingredientsStr, numsale]);
        res.status(200).json(result);
    } catch (error) {
        console.error("Error inserting data:", error);
        res.status(500).send("Not inserted");
    }
});

router.get('/:taste',async (req,res)=>{
    const taste=req.params.taste;

    try {
        if(taste=='spicy' || taste=='sour' || taste=='sweet')
        {
            const sql="select * from menu where taste=?";
            
            const [result]=await db.query(sql,[taste]);
            res.status(200).json(result);
        }
        else{
            res.status(404).send("not Found");
        }
    } catch (error) {
        console.log(error);
        
        res.status(500).send("internal server error",error);
    }

})

router.put('/:id',async(req,res)=>{
    const id=req.params.id;
    const { name, price, taste, ingredients, numsale } = req.body;
    try {
        const ingredientsStr = JSON.stringify(ingredients);

        const sql="update menu set name=?,price=?,taste=?,ingredients=?,numsale=? where id=?";
        const [result]=await db.query(sql,[name, price, taste, ingredientsStr, numsale,id]);
        res.status(200).json(result);
        
    } catch (error) {
        console.log(error);
        
        res.status(500).send("internal server error",error);

    }
})

router.delete('/:id',async(req,res)=>{
    const id=req.params.id;
    try {
        const sql="delete from menu where id =?";
        const [result]=await db.query(sql,[id]);
        res.status(200).json(result);


    } catch (error) {
         console.log(error);
        
        res.status(500).send("internal server error",error);
    }
})
export default router;
