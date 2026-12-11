//string to number conversion

let strNum="123"
console.log(typeof strNum) //string 
let num=Number(strNum) // using Number() function
console.log(num) // 123
console.log(typeof num) // number

console.log("======================================");
let valueNull=null
console.log(typeof valueNull) //Object 
let numNull=Number(valueNull) // using Number() function
console.log(numNull) // 0
console.log(typeof numNull) // number


// from boolean to number conversion
console.log("======================================");
let boolValue=true
console.log(typeof boolValue) //boolean
let numBool=Number(boolValue) // using Number() function
console.log(numBool) // 1
console.log(typeof numBool) // number

//from number to boolean conversion
console.log("======================================");
let numValue=1
console.log(typeof numValue) //number
let boolNum=Boolean(numValue) // using Boolean() function
console.log(boolNum) // true
console.log(typeof boolNum) // boolean


//from number to string conversion
console.log("======================================");
let numValue2=123
console.log(typeof numValue2) //number
let strNum2=String(numValue2) // using String() function
console.log(strNum2) // "123"
console.log(typeof strNum2) // string