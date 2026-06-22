// import os from 'node:os' ;
const os= require('os');

console.log('cpu specification',os.cpus());
console.log("CPU Architecture:", os.arch());
console.log("System Uptime:",os.uptime() / 3600, 'hours');
// console.log(os.hostname());
console.log('networkinterface:',os.networkInterfaces());