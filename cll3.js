//promise

let checking=new Promise((resolve,reject)=>
{
    let number = 4
    if(number % 2 ==0)
    {
        resolve("number is even")
    }else{
        reject("number is odd")
    }
})

checking.then((message)=>
console.log(message))
.catch((error)=>
console.error(error))