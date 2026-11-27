const querystring=require('querystring');
const obj=querystring.parse('name=sumanth &city=ballari');
console.log(obj.name);
console.log(obj.city);
