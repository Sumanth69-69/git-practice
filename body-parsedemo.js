import express from 'express';
import bodyParser from 'body-parser';
import {getallusers} from './userservice.js';
const app=express();
const port=1234;
app.use(bodyParser.json());
app.get('/',(req,res)=>{
    res.send("welcome to express js");
});
app.listen(port,()=>{console.log(`server running at http:localhost:${port}`)});