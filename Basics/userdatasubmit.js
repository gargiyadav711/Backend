function userDataSubmit(req,res){
    res.writeHead(200,{"Content-Type":"text/html"});
    res.write(`
        <h1>Data Submitted Successfully</h1>
    `);
    res.end();
}
module.exports=userDataSubmit;