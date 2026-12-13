function userForm(req,res){
    res.writeHead(200,{"Content-Type":"text/html"});
    res.write(`
        <form action="/submit" method="POST">
        <input type="text" name="username" placeholder="Enter your username">
        <input type="email" name="email" placeholder="Enter your email">
        <button type="submit">Submit</button>
        </form>`);
    res.end();
}
module.exports=userForm;