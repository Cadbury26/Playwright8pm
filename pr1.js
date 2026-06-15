//asynchronous

let RPM = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        let randomValue = Math.random//builtin function generates random values from 0 to 1
        if(randomValue>0.5)
        {
            resolve(randomValue+"value is greater than 0.5")
        }else{
            reject(new Error("value is less than 0.5"))
        }
    },4000)
})

RPM.
then(result=>{console.log("result is " + result)})
.catch(reject=>{console.log("rejected "+ reject)})

