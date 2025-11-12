import express from "express";
const app = express();
const PORT = 3000;
import user from ""

app.user(express.json());

app.use("/user",user);

app.listen(PORT,()=>{
    console.log('http//localhost:${PORT}');
    console.log('http://127.0.0.1:${PORT}');

})