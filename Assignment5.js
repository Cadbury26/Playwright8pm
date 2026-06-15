//create an array that contains your details(name, age, height, weight, address), remove address,
//add fav color at the end, delete age.. iterate using for..of  and for .. in

let a = ["Archana",26,167,71,"Coimbatore"]

a.pop()
console.log(a)

a.push("pink")
console.log(a)

delete a[1]
console.log(a)


for(let elements of a)
{
    console.log(elements)
}

for(let index in a)
{
    console.log(a[index])
}

 //a=[20,90,50,5,6,7], use filter function and find elements that are divisible by 5

 b=[20,90,50,5,6,7]

 function divi(i)
 {
    return i%5==0
 }

 let result=b.filter(divi)
 console.log(result)
 
 // b=[20,8,7], use map function and multiply each and every element by 4

 c=[20,8,7]
 function multi(x)
 {
    return x*4
 }

 let final= c.map(multi)
 console.log(final)
  
 // c=[2,4,5,6,6]. find product of all elements

 d=[2,4,5,6,6]
 function prodofall(y,z)
 {
    return y*z
 }

 let answer = d.reduce(prodofall,1)
 console.log(answer)