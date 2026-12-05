const http =require("http");
http.createServer((request, response)=>{
response.end("Hello World");
}).listen(7000);