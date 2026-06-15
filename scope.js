//global and local scope

//global scope

let a=30
let b=50 
let c=20

function addition()
{
    return a+b
}
    console.log("Addition of a and b is - "+ addition())

function subtraction()
{
    return b-c
}
    console.log("Subtraction of b and c is - "+ subtraction())


//spread operator
const e = [10,20,30,40,50]
const f = [...e,60,70,80,90]
console.log(f)

function avg(y,m,n,o,p,t)
{
    return (y+m+n+o+p+t)/6
}
let values = [10,20,30,40,50,60]
console.log(avg(...values))

//rest operator

function multiply(...values)
{
    prod=1
    for(let n of values)
    {
        prod*=n
    }

    return prod
}
console.log(multiply(1,2,3,4,5,6,7,8,9))