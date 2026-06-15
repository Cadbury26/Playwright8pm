// find biggest of four numbers using nested if else
a=6
b=9
c=10
d=3

if(a>b && a>c && a>d){
    console.log("a is the biggest of four numbers")
}else if (b>a && c>a && d>a) {
        console.log("b is the biggest of four numbers")     
    } else if (c>a && c>b && c>d) {
        console.log("c is the biggest of four numbers")   
    } else {
        console.log("d is the biggest of four numbers")      
    }
        
// check whether a  number is postive or not using ternary operator

A=20
B=-10

let result = B>0? "Positive number":"Negative number"
console.log(result)

// check whether a number is even or odd using if else

m=8
let ans = m%2

if(ans==0){
    console.log("m is an even number")
}else{
        console.log("m is an odd number")
    }
