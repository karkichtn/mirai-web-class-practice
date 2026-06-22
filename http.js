const http = require("http");
// console.log(http);
let server= http.createServer((req,res)=>{
    console.log("hi inside server...compute");


    res.end("facebook page sent");

});


server.listen(3000);
    
