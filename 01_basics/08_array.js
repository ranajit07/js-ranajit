//Array

const fruits = ["Apple", "Banana", "Cherry"];

// Accessing elements
console.log(fruits[0]); // Output: Apple
console.log(fruits[1]); // Output: Banana
console.log(fruits[2]); // Output: Cherry

// it can  mixed , resizeble

fruits[3] = "watermelon"; // Adding a new element

console.log(fruits); // Output: ["Apple", "Banana", "Cherry", "watermelon"]

fruits.pop(); // Removing the last element`
console.log(fruits); // Output: ["Apple", "Banana", "Cherry"]

console.log(fruits.includes("Mango")); // Output: false
console.log(fruits.includes("Cherry")); // Output: true

console.log("=====================================")

const numbers = [1, 2, 3, 4, 5,6,7,8,9,10];
// Iterating over an array
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

// Using forEach method
numbers.forEach(function(number) {
  console.log(number);
});

console.log(numbers.slice(1, 3)) // creating a new array with elements from index 1 to 2 (3 is not included)  ---> [2, 3]
console.log(numbers.splice(3, 3)) // removes 3 elements starting from index 1 and returns the removed elements --> [4, 5, 6] 


//array methods like map, filter, reduce, etc. are also available for arrays in JavaScript.
console.log("=====================================")

const arr1 = [1, 2, 3, 4, 5];
const arr2 =[6, 7, 8, 9, 10];
//arr1.push(arr2) // Merging arr2 into arr1 -->arr2 under arr1 using push method with spread 

console.log(arr1) // Output: [1, 2, 3, 4, 5, [6, 7, 8, 9, 10]] (two dimentional array)

arr1.concat(arr2) // Merging arr2 into arr1 using concat method
console.log(arr1.concat(arr2)) //output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] (one dimentional array)

// Another way to merge two arrays is using the spread operator:
const mergedArray = [...arr1, ...arr2];
console.log(mergedArray); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

console.log("=====================================")
let num=100
let num2=200
console.log(Array.of(num,num2)); // Output: [100, 200]