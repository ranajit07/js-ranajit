const number=100
console.log(number) //number 

const NewNumber= new Number(200) // using new keyword to create number object
console.log(NewNumber) //number object
console.log(NewNumber.toFixed(2)) // will give the string representation of the number object with 2 decimal places
console.log( NewNumber.toString())
console.log(typeof NewNumber.toString()) //string 

console.log( NewNumber.toString().length) // will give the length of the string representation of the number object


const num3 = new Number(1123.856) // using new keyword to create number object
console.log(num3.toFixed(2)) // will give the string representation of the number object with 2 decimal places
console.log(num3.toExponential(2)) // will give the string representation of the number object in exponential notation with 2 decimal places
console.log(num3.toPrecision(4)) // will give the string representation of the number object with 4 significant digits

const num4 = 10000000
console.log(num4.toLocaleString('en-IN')) // will give the string representation of the number object in local format with commas in indian format


console.log("===========Maths ===================")

const num5 = 10.9
console.log(Math.abs(-4)) // will give the absolute value of the number
console.log(Math.round(num5)) // will round the number to the nearest integer--> 11

console.log(Math.ceil(num5)) // will round the number up to the nearest integer --> 11

console.log(Math.floor(num5)) // will round the number down to the nearest integer --> 10

console.log(Math.trunc(num5)) // will remove the decimal part of the number and return the integer part
console.log(Math.sqrt(num5)) // will return the square root of the number

console.log(Math.random()) // will return a random number between 0 and 1
console.log((Math.random()*10) + 1 ) // will return a random number between 0 and 10 

