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

import express from 'express';
import path from 'path';
const app = express();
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