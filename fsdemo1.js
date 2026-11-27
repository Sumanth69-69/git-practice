const fs=require('fs');
fs.writeFileSync('sample2.txt','Nodejs is runtime envi using js');
console.log('file created');
const data=fs.readFileSync('sample2.txt','utf-8');
console.log(data);

fs.appendFile('sample2.txt','nodejs has several modules',(err)=>{
    if(err){
        console.log('error appending to file',err);
        return;
    }
    console.log("data appended");
});
fs.unlink('sample2.txt',(err)=>{
    if(err){
        console.log('error in deleting file');
        return;
    }
    console.log('file deleted successfully');
})
