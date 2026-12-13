const fs = require('fs');
//fs.writeFileSync('files/apple.txt', 'This is a fruit');
//fs.unlinkSync('files/apple.txt'); //delete file
const data = fs.readFileSync('files/apple.txt', 'utf-8');
console.log(data);
//fs.appendFileSync('files/apple.txt', ' and it is red in color'); //append data to file

console.log(process.argv[2]);
const operation = process.argv[2];
if(operation == "write") {
    const name = process.argv[3];
    const content = process.argv[4];
    const filePath = `files/${name}.txt`;
    const data = fs.writeFileSync(filePath, content);
    console.log(data);
}
else if (operation=="update"){
    const name = process.argv[3];
    const content = process.argv[4];
    const filePath = `files/${name}.txt`;
    const data = fs.appendFileSync(filePath, content);
    console.log(data);
}
else if (operation=="delete"){
    const name = process.argv[3];
    const filePath = `files/${name}.txt`;
    const data = fs.unlinkSync(filePath);
    console.log(data);
}
else{
    console.log("Invalid operation");
}