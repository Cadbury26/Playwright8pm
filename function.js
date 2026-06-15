//type 1 general function
//area of rectangle

function rectangle()

{
    let l=2
    let b=3
    console.log("area of rectangle is " + l*b)
}

rectangle()

//type 2 function with return statement
//multiply two numbers

function multiplication()
{
    let a = 10
    let b= 5
    return a*b
}

console.log(multiplication())

//avg of three numbers

function average()
{
    let A=5
    let B=10
    let C=15

    return (A+B+C)/3
}

let result = average()
console.log("The average of three numbers is "+result)

//type 3a function with parameters
//display height and weight
function display(height,weight)
{
    console.log("My height is " +height)
    console.log("My weight is " +weight)
}

display(167,74)
display(178,65)

//type 3b function with parameters and return stmnt
function addition(a,b)
{
    return a+b
}

console.log("The addition of 2 numbers is " +addition(3,8))