const express=require('express');
const app=express();
const port=4001;
app.use(express.json());

//get request
app.get('/',(req,res)=>{
    res.send("welcome to express js");
});
app.get('/user',(req,res)=>{
    res.json({
        id:1,
        name:"sumanth",
        city:"hyderabad"
    });
});
//post request
app.post('/user',(req,res)=>{
    const user=req.body;
res.send(`user details added successfully`)});

app.put('/user:id')



app.listen(port,()=>{
    console.log(`server running at http:localhost:${port}`);
});