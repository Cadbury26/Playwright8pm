//filter - here b denotes each element in a

let a = [3,15,18,40,89]

function major(b)
{
    return b>=18
}
result=a.filter(major)
console.log(result)

//map--keeping elements in a as data here....and here m denotes each element in array

function apply(m)
{
    return m+20
}
final=a.map(apply)
console.log(final)

//reduce
p=[2,4,6,7,9]

function multiply(d,x)
{
    return d*x
}
let answer=p.reduce(multiply,1)
console.log(answer)

