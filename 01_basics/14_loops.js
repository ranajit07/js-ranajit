


for (let i = 2; i < 10; i++) {
    let isPrime = true;

    for (let divisor = 2; divisor * divisor <= i; divisor++) {
        if (i % divisor === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        console.log(i);
    }
}

let a=1
while(a<=5){
    console.log("while loop");
    console.log(a);
    a++;
}


let b=1
do{
    console.log("b-",b);
    b++;
}while(b <=5)


// For -of  (strings and array)
//for -in

str="ranajit"
len=0

for (let val of str){

    console.log(val)
    if (val){
        len++
    } 
    
}
console.log(len)


//object -for in used


let student={
    name:"ranajit",
    age:20,
    isstudent:true
}

for(let key in student){
    console.log("key=",key, "value=",student[key])
}