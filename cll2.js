//callback hell - nested callbacks
//asynchronous function - time delayed functions

function work1(callback)
{
    setTimeout(()=>{
    console.log("work1")
    callback()

    },2000)
}

function work2(callback)
{
    setTimeout(()=>{
    console.log("work2")
    callback()
    },2000)
   
    
}

work1(function()
{
    work2(function()
{
    console.log("all completed")
})
})

