let name="ranajit"    //string
let age=28        //integer

// console.log(name + age  + "value" )

console.log(`Hello my name is ${name} and I am ${age} years old.`)   // interpolation just like python f string


const gameName =new String("cricket") // using new keyword to create string object

console.log(gameName[1]) // object property access using index 1 will give "r" as output

console.log(gameName.__proto__) // will give the prototype of the string object

console.log(gameName.length) // will give the length of the string object

console.log(gameName.toUpperCase()) // will give the string in uppercase

console.log(gameName.toLowerCase()) // will give the string in lowercase

console.log(gameName.charAt(2)) // will give the character at index 2

console.log(gameName.indexOf("c")) // will give the index of first occurrence of "c"

console.log(gameName.lastIndexOf("c")) // will give the index of last occurrence of "c"

console.log(gameName.includes("cric")) // will return true if the string contains "cric"

console.log(gameName.startsWith("cri")) // will return true if the string starts with "cri"

console.log(gameName.endsWith("ket")) // will return true if the string ends with "ket"

console.log(gameName.slice(1, 4)) // will return a substring from index 1 to 4 (not including 4) ---> "ric"


console.log(gameName.substring(1, 4)) // will return a substring from index 1 to 4 (not including 4) ---> "ric"

console.log(gameName.split("c")) // will split the string into an array of substrings using "c" as the delimiter ----> ["", "ri", "ket"]

console.log(gameName.replace("cric", "foot")) // will replace the first occurrence of "cric" with "foot" ----> "footket"

let Newvalue= new String("    Ranajit    ") // using new keyword to create string object

console.log(Newvalue.trim()) // will remove the whitespace from both ends of the string ----> "Ranajit"

