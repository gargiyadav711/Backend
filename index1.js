import mongoose from "mongoose";
import express from "express";
import studentsModel from "./model/studentsModel.js";

const app = express();
app.use(express.json())
await mongoose.connect("mongodb://localhost:27017/").then(() => {
    console.log("_____connected");
})

app.get("/", async (req, res) => {
    const studentData = await studentsModel.find();
    res.send({
        message: "data stored",
        success: true
    })
})

app.post("/save",async (req, res) => {
    console.log(req.body);
    const studentData = await studentsModel.create(req.body)
    res.send({
        message: "data stored",
        success: true,
        storedInfo: studentData
    })
})
app.put("/update/:id",async (req, res) => {
    const id =req.params.id;
    const studentData = await studentsModel.findByIdAndUpdate(id,{...req.body})
    res.send({
        message: "data updated",
        success :true,
        info:null
    })
})
app.delete("/delete/:id",async (req, res) => {
    const id =req.params.id;
    const studentData = await studentsModel.findByIdAndDelete(id)
    res.send({
        message: "data deleted",
        success :true,
        info:studentData
    })
})
app.listen(2000);
/*async function dbConnection (){
    await mongoose.connect("mongodb://localhost:27017/")
    const schema = mongoose.Schema({
        name:String,
    })

    const testModel = mongoose.model('test1',schema);
    const result = await testModel.find();
    console.log(result);
}
dbConnection();*/