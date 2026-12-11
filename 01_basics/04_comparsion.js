console.log("2" > 1); // true, because "2" is converted to number 2 and 2 > 1



console.log(null > 0); // false, because null is converted to 0 and 0 is not greater than 0
console.log(null == 0); // false, because null is only equal to undefined and not equal to any other value (undefined ==0)
console.log(null >= 0); // true, because null is converted to 0 and 0 is equal to 0


console.log(undefined > 0) // false 
console.log(undefined == 0) //false
console.log(undefined>= 0); // fale 

console.log ("2" === 2) //false check datatype wise
