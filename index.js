import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const port = 3000;

app.get ("/", (req, res) => {
    res.send("Cohort!");
});

app.get("/ravi", (req, res) => {
    res.send("Ravi!");
});

app.get("/kant", (req, res) => {
    res.send("Kant!");
});

console.log(process.env);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});