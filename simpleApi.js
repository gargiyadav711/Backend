const http = require("http");
const userData = [
    {
        name :'Harry',
        age : 20,
        email:'harry@text.com'
    },
    {
        name :'John',
        age : 25,
        email:'john@text.com'
    },
    {
        name :'Smith',
        age : 30,
        email:'smith@text.com'
    }
];

http.createServer((req, resp) => {
    resp.setHeader("Content-Type", "application/json");
    resp.write(JSON.stringify(userData));
    resp.end();
}).listen(4000);