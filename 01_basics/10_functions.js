function callfunc() {
    console.log("this is a function");
}

callfunc();

function saymyName(name) {
    if (!name) {
        console.log("Please pass a username");
        return;
    }
    console.log(`Hello, my name is ${name}`);
}

saymyName("ranajit");
saymyName();


function addnumber(num1, num2) {
    return num1 + num2;
}

const result = addnumber(3, 5);
console.log("Result :", result);


// ... is rest operator or spread operator

function cartPrice(...num) { // Rest operator
    return num;
}

console.log(cartPrice(200, 400, 500)); // Output: [200, 400, 500]

function cartPrice2(var1, var2, ...num) {
    return num;
}

console.log(cartPrice2(200, 400, 500, 2000, 4500)); // var1 = 200, var2 = 400, num = [500, 2000, 4500]


const user = {
    username: "ranajit",
    price: 50
};

function handleObject(anyobject) {
    console.log(`The username is ${anyobject.username} and price is ${anyobject.price}`);
}

handleObject(user);

