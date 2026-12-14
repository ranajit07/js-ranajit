 const user ={
    username : "Ranajit",
    price : 999,
    
    welcomeMessage : function(){
        console.log(`${this.username} price is ${this.price}`)
        console.log(this)
    }
 }

 user.welcomeMessage()
 user.username="sam"
 user.welcomeMessage()
// console.log(this)  // if this is run in browser console then it would return windows but here it is empty 


// this can be used in object but not in a function

function a(){
    username ="ranajit"  
    console.log(this)
    console.log(this.username) // undefined  only if username is const and let and var but id we c
}

a()


//Arrow function

const addtwo =(num1 , num2) => {
    return num1 + num2
}

console.log(addtwo(3,5))

const addtwo_implicit =(num1 , num2) =>   num1 + num2


console.log(addtwo_implicit(3,3))