const http = require('http');
http.createServer((req, resp) => {
    console.log(req);
    if (req.url == "/") {
        resp.write("<h1>Hello World</h1>");
    }
    else if (req.url == "/about") {
        resp.write("<h1>About Page</h1>");
    }
    else {
        resp.write("<h1>404 Page Not Found</h1>");
    }
    resp.end("Hii");
}).listen(5600)