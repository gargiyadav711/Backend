/*import express from 'express'
import multer from 'multer'
import fs from 'fs'
const app = express();
fs.mkdirSync('uploads', { recursive: true })

const storage = multer.diskStorage({
    destination:function (req,file,cb){
        cb(null,'uploads')
    },
    filename:function (req,file,cb){
        cb(null,file.originalname)
    },
})
const upload = multer({ storage })

app.get("/",(req,res)=>{
    res.send(`
        <form action="/upload" method="post" enctype="multipart/form-data">
        <input type="file" name="myfile"/>
        <button type="submit">Upload File</button>
        </form>
        `)
})
app.post("/upload",upload.single('myfile'),(req,res)=>{
    res.send(
        {
            message:'file uploaded',
            info :req.file
        }
    )
})
app.listen(2000);*/
import { MongoClient } from "mongodb";
const url="mongodb://gargiyadav711_db_user:C3j1CHHZtitsvT96@ac-tbugkzs-shard-00-00.d8rtk68.mongodb.net:27017/?directConnection=true&authSource=admin&tls=true";
const database="school";
const collection="student";
const client=new MongoClient(url);

async function dbConnection()
{
    await client.connect();
    console.log(".........connect..........");
    const db=client.db(database)
    const collectResult=db.collection(collection);
    const result=await collectResult.find().toArray();
    console.log(result);
}
dbConnection().catch((error)=>{
    console.error("Database connection failed:", error.code || error.message);
});