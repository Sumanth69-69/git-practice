const path=require('path');
const direName=path.dirname('C:/Users/nsuma/OneDrive/Desktop/Nodejs/pathdemo.js');
console.log("Directory name:"+direName);
const baseName=path.basename('C:/Users/nsuma/OneDrive/Desktop/Nodejs/pathdemo.js');
console.log('filename:',baseName);
const extName=path.extname('C:/Users/nsuma/OneDrive/Desktop/Nodejs/pathdemo.js');
console.log('extension:',extName);