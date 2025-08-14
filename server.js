import express from "express";
import bodyParser from "body-parser";
import { db } from "./db.js";
import personRouter from "./routes/personRouter.js";
import menuRouter from "./routes/menuRouter.js";
const app = express();
const port = process.env.PORT|| 5000;

app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send('hello from simple server :)');
});

app.use("/person", personRouter);

// Menu routes

app.use('/menu',menuRouter);
app.listen(port, () => console.log(`> Server is up and running on port : ${port}`));
