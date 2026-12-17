import express from 'express'
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MongoClient, ObjectId } from 'mongodb';

const app = express();
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
app.set('view engine', 'ejs');
app.set('views', path.join(currentDirectory, 'views'));

const dbName="test"
const url ="mongodb://localhost:27017"
const client =new MongoClient(url)
app.use(express.urlencoded({extended:true}))
app.use(express.json());
client.connect().then((connection)=>{
    const db =connection.db(dbName);
    app.get("/api",async (req, res) => {
        const collection = db.collection('test1')
        const students =await collection.find().toArray();
        res.send(students)
    })
     app.get("/add",(req, res) => {
        res.send(`<form action="/add-student" method="post">
        <label for="name">Username:</label>
        <input type="text" id="name" name="username">
        <button type="submit">Login</button>
    </form>`)
    })
    app.post("/add-student",async (req, res) => {
       const collection = db.collection('test1')
       const name = typeof req.body?.username === 'string' ? req.body.username.trim() : ''
       if (!name) {
           return res.status(400).send('Name is required.')
       }

       await collection.insertOne({ name })
       // const students =await collection.find().toArray();
       res.send("SAVED")
    })
    app.post('/add-student-api',async (req, res) => {
         const collection = db.collection('test1')
         const result =await collection.insertOne(req.body);
         res.send({"message":result})
    });
    app.delete('/delete/:id',async (req, res) => {
        const collection = db.collection('test1')
        const result =await collection.deleteOne({_id: new ObjectId(req.params.id)});
        if(result){
            res.send({
                message :"student data deleted",
                success:true
            })
        }
        else{
            res.send({
                message :"student data not deleted",
                success:false
            })
        }
    });
})
app.listen(2000)
