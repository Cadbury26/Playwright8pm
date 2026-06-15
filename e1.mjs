//export 

let company = "QTREE"

let getcompanyname = function()
{
    return company.toLowerCase()
}

let set = function(newvalue)
{
    company = newvalue  
}

//named exports

export{company,getcompanyname,set}