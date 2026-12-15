const { use } = require("react");

function callfunc (){
    console.log("this is a fuction")
}

callfunc()

function saymyName(name){
    if (!name){
        console.log(`${name} - please pass username`);
        return 
    }
    console.log(`hello my name is ${name}`)
}

saymyName("ranajit")
saymyName()


function addnumber(num1 , num2){
    
    return num1 + num2
}

const result = addnumber(3,5)
console.log("Result :", result)


// ... is rest operator or spread operator

function cartPrice(...num){   //---> rest operator ...
     return num
}

console.log(cartPrice(200,400,500)) // Output as [200 , 400, 500] as an array

function cartPrice2(var1, var2 ,...num){   
    return num
}

console.log(cartPrice2(200,400,500,2000, 4500))  //var1=200  , var2=400  and ...num rest 


const user ={
    username : "ranajit",
    price : 50
}

function handleObject(anyobject){
    console.log(`the username is ${anyobject.username} and price is ${anyobject.price}`)
}

handleObject(user)