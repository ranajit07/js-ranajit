//objects

//object litreral

//symbols are unique and immutable data types that can be used as keys for object properties. They are often used to create private or hidden properties in objects.

const sym1 = Symbol("key1"); //symbol is created using the Symbol() function and it takes an optional description as an argument. In this case, the description is "key1".

const JsUser ={
    name : "Ranajit",
    "full Name" : "Ranajit Choudhury",
    [sym1] : "value1", //symbol is used as a key for the property and it is not accessible using dot notation or bracket notation with a string key. It can only be accessed using the symbol itself. it defined as [sym1] : "value1" in the object literal.
    age : 28,
    email : "ranajitchoudhury@gmail.com",
    isLoggedIn : true,
    lastLoginDays : ["Monday", "Tuesday", "Wednesday"],
}

console.log(JsUser.name);
console.log(JsUser["email"]);
console.log(JsUser["full Name"]);
console.log(JsUser[sym1]); // Accessing the property using the symbol key

JsUser.age = 29; // Updating the value of the age property
console.log(JsUser["age"]); // Output: 29
//Object.freeze(JsUser); // Freezing the object to prevent any further modifications
JsUser.age = 30;    // Attempting to update the value of the age property after freezing the object
console.log(JsUser["age"]); // Output: 29 (the value remains unchanged) 

console.log(JsUser);

//fuction
JsUser.greetUser = function() {
    console.log(`Hello ${this.name}, welcome back!`);
}

console.log(JsUser.greetUser) //output: [Function (anonymous)]
JsUser.greetUser() //output: Hello Ranajit, welcome back!




//Singleton pattern is a design pattern that restricts the instantiation of a class to a single instance and provides a global point of access to that instance. It is often used to manage shared resources or to coordinate actions across a system.

const Singleton = function() {
    let instance; // Private variable to hold the single instance
}

const  regularUser ={
    email:"ranajit@gmail.com",
    fullName:{
        userfullname :{
            firstname :"Ranajit",
            lastname : "Choudhury",
        }
    }
} 

console.log(regularUser.fullName.userfullname.firstname); // Output: Ranajit

const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const mergedObj = { ...obj1, ...obj2 }; // Merging obj1 and obj2 using the spread operator
//or 
const mergedObj2 = Object.assign({}, obj1, obj2); // Merging obj1 and obj2 using Object.assign() {} is the target object  so that the original objects are not modified

console.log(mergedObj); // Output: { a: 1, b: 3, c: 4 } (the value of b is overwritten by obj2)
console.log(mergedObj2); // Output: { a: 1, b: 3, c: 4 } (the value of b is overwritten by obj2)

console.log(Object.keys(mergedObj)); 
console.log(Object.values(mergedObj));
console.log(Object.entries(mergedObj)); // Output: [ [ 'a', 1 ], [ 'b', 3 ], [ 'c', 4 ] ] (an array of key-value pairs)

console.log(mergedObj.hasOwnProperty('a')) // Output: true (checks if the object has the property 'a')


//Object destructuring is a feature in JavaScript that allows you to extract values from objects and assign them to variables in a more concise way. It can be used to extract properties from an object and assign them to variables with the same name as the property, or to assign them to variables with different names.

const user = {
    name: "Ranajit",
    email: "ranajit@gmail"}

const {email} = user
console.log(email);

const {email: email_rename} = user
console.log(email_rename);

