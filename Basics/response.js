const http =require("http");
const server = http.createServer((req, resp)=>{
    resp.setHeader("Content-Type", "text/html");
    resp.write(`
        <html>
            <head>
                <title>My First Page</title>
            </head>
            <body>
                <h1>Welcome to My First Page</h1>
                <p>This is a simple HTML page served by a Node.js server.</p>
            </body>
        </html>
    `);
    resp.end();
    process.exit();
});
server.listen(4800);