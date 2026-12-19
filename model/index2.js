import express from 'express'
import cors from 'cors'

const app=express();
app.use(cors());
app.get("/",(req,res)=>{
    res.send({
        name :"gargi",
        age: 21
    })
})
app.listen(2000);
