console.log("============SCOPE=====================")

let a = 30
const b = 20
var c =10

console.log(a);
console.log(b);
console.log(c);


if (true){
    let a = 30  // this will not be print outside this scope
    const b = 20 // this will not be print outside this scope
    var c =10 // this will   print outside this scope (not recomended)
    d=40 // this will  print outside this scope (not recommended )
}


for (let i=0 ; i < 10 ; i++){
    const element = i
   // console.log(element)
}

//hositing

console.log("value -",addone(5))
function addone(num1){
    return num1 +1
}

//console.log("hoisiting value -",addtwo(5)) //Cannot access 'addtwo' before initialization
const addtwo= function addtwo(num2){
     return num2 +1
}

console.log("hoisiting value -",addtwo(6))
