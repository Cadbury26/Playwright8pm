//print your age 5 times using for loop
for(i=0;i<5;i++)
{
    console.log("26")
}

//print 9th table in reverse order using do while
i=90
do
{
    console.log(i)
    i=i-9
}
while(i>=9)

//check whether a number is greater than 5 or not
let a = 3
if(a>5)
{
    console.log("a is greater than 5")
}else{
    console.log("a is lesser than 5")
}

//create a function that returns perimter of rectangle (2*(l+b))

function perimeter()
{
    l=2
    b=10
    console.log("perimeter of a rectangle is " + (2*(l*b)))
}
perimeter()

// create a function that displays ur address

function display()
{
    console.log("48/4A,poonganagar,kurichi,Sundarapuram,Coimbatore-641024")
}
display()

//create a function that finds body mass index (use parameter and return statement )
 function BMI(height,weight)
 {
    return height/weight;
 }
 console.log("My BMI is - " + BMI(170,74))

 //create a function that finds smallest of two numbers

 function smallest()
 {
    let a = 40
    let b= 80
    let r = a<b? "a is smallest" : "b is smallest"
    console.log(r)

 }
 smallest()

 //create a function that returns area of quadrilateral 

 function quadrilateral(d,h1,h2)
 {
    return (1/2)*d*(h1+h2)
 }
 console.log("The area of quadrilateral is " +quadrilateral(2,4,8))
