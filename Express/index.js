//const express = require('express');
//import express from 'express';
//import home from './pages/home.js';
//import login from './pages/login.js';
//const app = express();

//app.get('/', (req, res) => {
//    res.send(home());
//})
//app.get('/login', (req, res) => {
//    res.send(login());
//})
//app.post('/submit', (req, res) => {
//    res.send('<h1>Data Submitted</h1>');
//})
//app.listen(2000)

/*import express from 'express';
import path from 'path';
const app = express();

app.use((req, res, next)=>{
    console.log(req.url);
    next();
});

const abspath = path.resolve('view');

const publicpath = path.resolve('public');
app.use(express.static(publicpath));

app.get('/', (req, res) => {
    res.sendFile(path.join(abspath+'/home.html'));
});
app.get('/login', (req, res) => {
    res.sendFile(path.join(abspath+'/login.html'));
});
app.use((req, res) => {
    res.status(404).sendFile(path.join(abspath+'/404.html'));
});
app.listen(2000);

import express from 'express';
import path from 'path';
const app = express();

function ageCheck (req,res,next){
    if(!req.query.age || req<18) 
    {
        res.send("Alert ! can't access");
    }
    else{
        next();
    }
}

app.use(ageCheck)

app.get('/', (req, res) => {
    res.send('<h1>HomePage</h1>');
});

app.get('/login', (req, res) => {
    res.send('<h1>LoginPage</h1>');
});

app.get('/admin', (req, res) => {
    res.send('<h1>AdminPage</h1>');
});
app.listen(2000);*/
/*import express from 'express';
const app = express();

function ageCheck (req,res,next){
    if(!req.query.age || req.query.age<18) 
    {
        res.send("Alert ! can't access");
    }
    else{
        next();
    }
}

app.get('/', (req, res) => {
    res.send('<h1>Home</h1>');
});
app.get('/login', (req, res) => {
    res.send('<h1>Login</h1>');
});
app.get('/user',ageCheck, (req, res) => {
    res.send('<h1>User</h1>');
});
app.get('/products', (req, res) => {
    res.send('<h1>Products</h1>');
});

app.listen(2000);*/

/*import express from 'express';
import path from 'path';
const app = express();

app.use(express.urlencoded({extended:false}));//built in middleware of express js
const publicpath = path.resolve('public');
app.use(express.static(publicpath));

app.get('/', (req, res) => {
    const filePath = path.resolve('view/home.html')
    res.sendFile(filePath);
});

app.get('/login', (req, res) => {
    res.send(`
       <form action="/submit" method="post">
        <label for="username">Username:</label>
        <input type="text" id="username" name="username">
        <label for="password">Password:</label>
        <input type="password" id="password" name="password">
        <button type="submit">Login</button>
    </form>
        `);
});
app.post('/submit', (req, res) => {
    console.log(req.body);
    res.send('<h1>Submitted</h1>');
});
app.get('/products', (req, res) => {
    res.send('<h1>Products</h1>');
});

app.listen(2000);*/

/*import express from 'express';
import morgan from 'morgan';//external  middleware
const app = express();
app.use(morgan('dev'))
app.get('/', (req, res) => {
    res.send('<h1>Products</h1>');
});

app.listen(2000);*/

//Error handling middleware
/*
import express from 'express';
const app = express();
app.get('/', (req, res) => {
    res.send('<h1>Home</h1>');
});
app.get('/login', (req, res) => {
    res.send('<h1>Login</h1>');
});
app.get('/user',(req, res) => {
    res.send1('<h1>User</h1>');
});
app.get('/error', (req, res) => {
    res.send('<h1>Error</h1>');
});
function errorHandling(error,req,res,next){
    res.status(error.status || 500).sendFile("Try after some time")
}
app.use(errorHandling)

app.listen(2000);*/

//<=====Template Engine=====>

import { log } from 'console';
import express from 'express';
import path from 'path';
const app = express();

app.use(express.urlencoded({extended:false}))
app.set('view engine', 'ejs');
app.set('views', path.resolve('view'));

//app.get('/', (req, res) => {
//    res.render('home.ejs',{name:"Gargi" ,branch:'cse'});
//});

app.get('/add-user',(req,res)=>{
    res.render('addUser.ejs');
});
app.post('/submit-user',(req,res)=>{
    console.log(req.body);
    res.render('SubmitUser.ejs',req.body);
});

app.get("/users",(req,res)=>{
    const users=['gargi','ananya','navya'];
    res.render('users.ejs',{users:users});
});

app.listen(2000);