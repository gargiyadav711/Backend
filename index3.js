import express from 'express'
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
app.listen(2000);