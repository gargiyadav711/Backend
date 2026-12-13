const http = require('http');
const fs = require('fs');
http.createServer((req, res) => {
    if(req.url == '/')
    {
        fs.readFile('web.html', 'utf8', (err, data) => {
        if(err){
            res.writeHead(500,{"content-type": 'text/plain'});
            res.end("Internal server error");
            return false;
        }
        res.writeHead(200, { "content-type": 'text/html' });
        res.write(data);
        res.end();
    });
    }
    else if(req.url == '/style.css'){
        fs.readFile('style.css', 'utf8', (err, data) => {
        if(err){
            res.writeHead(500,{"content-type": 'text/plain'});
            res.end("css file not found");
            return false;
        }
        res.writeHead(200, { "content-type": 'text/css' });
        res.write(data);
        res.end();
    });
    }
    else if(req.url == '/header.html'){
        fs.readFile('header.html', 'utf8', (err, data) => {
        if(err){
            res.writeHead(500,{"content-type": 'text/plain'});
            res.end("header file not found");
            return false;
        }
        res.writeHead(200, { "content-type": 'text/html' });
        res.write(data);
        res.end();
    });
    }
    

}).listen(2000);