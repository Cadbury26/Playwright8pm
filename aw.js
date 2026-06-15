//await

function display()
{
    return new Promise(resolve=>{
        setTimeout(()=>{
            resolve("Welcome")
        },3000)
    })
}

async function message()
{
    let result = display()
    console.log(result)
    setTimeout(()=>{
            console.log("Hi gm")

    },2000)
}

message()