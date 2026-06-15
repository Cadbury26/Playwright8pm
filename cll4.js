//synchronous - follows the execution without delay
//asynchronous - time delayed function

console.log("first")
setTimeout(()=>{
console.log("second")
},3000)
console.log("last")