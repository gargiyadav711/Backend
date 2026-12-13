const http = require('http');
const fs = require('fs');

http.createServer((req, resp) => {
    fs.readFile('web.html', 'utf8', (err, data) => {
        if (err) {
            resp.writeHead(500, { 'Content-Type': 'text/html' });
            resp.write("Error: file not found");
            resp.end();
            return;
        }
        resp.writeHead(200, { 'Content-Type': 'text/html' });
        resp.write(data);
        resp.end();
    });
}).listen(5000)