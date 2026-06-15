//Arithmetic operators
//++ - preincrementation and postincrementation

age = 26

console.log(age)
console.log(++age)
//console.log(age++)

//-- - predecrementation and postdecrementation

age = 50

//console.log(--age)
console.log(age--)
console.log(age)

//Assignment operators (+=,-=,*=,/=)

let num = 20
//console.log(num+=10)
//console.log(num-=5)
//console.log(num*=3)
console.log(num/=5)

//Comparison operators (>,<,>=,<=)

//Logical operators (&& and ||)
let r=5
let p=10
/*console.log(r>0 && p>5) //true and true
console.log(r==4 && p>15) //false and false
console.log(r==5 && p>20) //true and false
console.log(r<3 && p==10) //false and true*/

console.log(r>0 || p>5) //true and true
console.log(r==4 || p>15) //false and false
console.log(r==5 || p>20) //true and false
console.log(r<3 || p==10) //false and true
 
//ternary operator (condition? true:false)

let age1= 25

let result=age1>18? "eligible":"not eligible"
console.log(result)

A=18
B=60

let ans = A>B? "true" : "false"
console.log(ans)
