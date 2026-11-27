const express=require('express');
const app=express();
const port=3006;
function logger(req,res,next){
    console.log(`${req.method} ${req.url} at ${new Date().toISOString()}`);
    next();
}
app.use(logger);
app.get('/',(req,res)=>{
    res.send('Hello middleware');

})
app.listen(port,()=>{
    console.log('server is running');
})