//console .log ("apple");
//setTimeout(()=>{
//    console.log("mango");// Async
//},0);
//console.log("banana");
const fs=require("fs");
const data=fs.readFileSync("test.txt","utf-8");
console.log(data);
console.log("END");
