/*const http =require('http');
http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/html'});
    console.log(req.url);

    if(req.url === '/'){
    res.write(`
        <form action="/submit" method="POST">
        <input type="text" name="username" placeholder="Enter your username">
        <input type="email" name="email" placeholder="Enter your email">
        <button type="submit">Submit</button>
        </form>
        `);
    }
    else if(req.url === '/submit'){
        res.write('<h1>Form Submitted</h1>');
    }
    res.end();
}).listen(3000)*/
const http = require('http');
const fs = require('fs');
const queryString = require('querystring');

http.createServer((req, res) => {
    fs.readFile('form.html', (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/html' });
            res.write('<h1>500 Internal Server Error</h1>');
        }
        if (req.url === '/') {
            res.write(data);
        }
        else if (req.url === '/submit') {
            let databody=[];
            req.on('data', (chunk) => {
                databody.push(chunk);
            });
            req.on('end', () => {
                let rawdata = Buffer.concat(databody).toString();
                let readableData = queryString.parse(rawdata);
            
                let dataString = "My name is " + readableData.username + " and my email is " + readableData.email;
                console.log(dataString);
            });
            res.write(`<h1>Form Submitted</h1>`);
        }
        res.end();
    });
}).listen(3000);
