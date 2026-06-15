//callback function - a function that runs later/after some other action has finished

function goodmorning()
{
    console.log("Goodmorning")
}

function wishing(name,callback)
{
    console.log("hi " + name)
    callback()
}

wishing("Achu",goodmorning)

//example 2

function product(x,y,callback)
{
    let result = x*y
    callback(result)
}

function display(result)
{
    console.log(result)
}

product(2,9,display)