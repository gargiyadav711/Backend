const http=require("http");
const userForm=require("./userform");
const userDataSubmit=require("./userdatasubmit");
http.createServer((req,res)=>{
    if(req.url=="/"){
        return userForm(req,res);
    }
    else if(req.url=="/submit"){
        return userDataSubmit(req,res);
    }
    res.writeHead(404,{"Content-Type":"text/html"});
    res.end("<h1>Not Found</h1>");
}).listen(8000);