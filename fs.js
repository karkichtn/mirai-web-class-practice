const fs = require('fs')
// console.log(fs);

console.log("hello");


//sync->blocking operatios
let result = fs.readFileSync('file.txt',"utf8");
console.log("prin");




//
console.log(result);




//async ->non-blocking operations
fs.readFile("file.txt","utf-8",(error, data) =>{
    if(error){
        throw error;
    }
    else{
        console.log(data);
    }
})

console.log("hello 2")



