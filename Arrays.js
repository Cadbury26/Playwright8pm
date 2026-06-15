//Arrays

//1
let a = new Array (1,2,3,4,5,6,7,8,9,10)
console.log(a)

//2
let b = ["red","blue","pink","yellow"]
console.log(b)

//to find the length of the array
console.log(b.length)

//accessing one element
console.log(b[2])
console.log(b.at(0))

//accessing a series of elements
console.log(b.slice(1,4))

//pop - deletes the last element
b.pop()
console.log(b)

//push - adds after the last data
b.push("magenta")
console.log(b)

//another way to add element at last
b[4]="lilac"
console.log(b)

//unshift function - to add elements to the beginning
b.unshift("black")
console.log(b)

//add elements inbtw
b.splice(2,0,"grey")
console.log(b)

//deletes the first data
b.shift()
console.log(b)

//deleting inbtw data
delete b[1]
console.log(b)

//sort
b.sort()
console.log(b)

//reverse
b.reverse()
console.log(b)

//find index of
console.log(b.indexOf("magenta"))
console.log(b.lastIndexOf("blue")) //if we have two or more "blue"

//Iteration of arrays

c=[10,20,30,40,50]

/*for(i=0;i<c.length;i++)
{
    console.log(c[i])
}*/

/*for(let index in c)
{
    console.log(c[index])
}*/

for(let elements of c)
{
    console.log(elements)
}

//for...each
d=[10,20,30,40,50]

d.forEach((item)=>{

    console.log(item)
    
});