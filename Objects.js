//create an object that contains fav place, fav clr, fav fruit

let v1={
    fav_place: "Coimbatore",
    fav_clr: "Blue",
    fav_fruit:"Mango",
    fav_number:function(){
        return 4
    },
    fav_actor: function(){
        return "Suriya"
    }

}

console.log(v1)

console.log(v1.fav_clr)

console.log(v1["fav_fruit"])

//add new value
v1.fav_food="Biryani"
console.log(v1)

//change the name
v1.fav_fruit="Jackfruit"
console.log(v1)

//remove the age
delete v1.fav_clr
console.log(v1)

//iteration
for(let i in v1)
{
    console.log(i + ":" + v1[i])
}

console.log(v1.fav_number())
console.log(v1.fav_actor())

let v2 = {
    name: "Archana",
    age: 26
}

console.log(v2)

let v3={...v1,...v2}
console.log(v3)