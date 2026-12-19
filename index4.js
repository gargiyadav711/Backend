import express from 'express'
const app = express();

app.set("view engine",'ejs');
app.use(express.urlencoded({extended:true}))
app.get("/login",(req,res)=>{
    res.render('login')
})
app.post("/profile",(req,res)=>{
    res.setHeader('Set-Cookie',[
        "login=true; Path=/",
        "name="+(req.body.name)+"; Path=/"
    ])
    res.render('profile')
})
app.get("/",(req,res)=>{
    const cookiesData=req.get('cookie') || "";
    const nameCookie=cookiesData.split(";").find((cookie)=>cookie.trim().startsWith("name="));
    const name=nameCookie ? decodeURIComponent(nameCookie.trim().slice("name=".length)) : "";
    res.render('home',{name})
})
app.listen(2000);