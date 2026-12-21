import express from "express";
import nodemailer from "nodemailer";
const app = express();

const transporter =nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:'gargiyadav711@gmail.com',
        pass:'zymjmocunjeblkjb'
    }
});

app.use(express.urlencoded({extended:true}))
app.set("view engine",'ejs');
app.get("/email",(req,res)=>{
    res.render("email")
})
app.post("/submit",(req,res)=>{
    console.log(req.body)
    const mailOption={
        from: 'gargiyadav711@gmail.com',
        to:'gargiyadav711@gmail.com',
        subject:req.body.subject,
        text:req.body.email
    }
    transporter.sendMail(mailOption,(err,info)=>{
        if(err){
            res.send("email failed");
        }
        else{
            res.send("sent");
        }
    })
})
app.listen(2000);