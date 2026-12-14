//Asyncronous code exeecution allow to execute next intruction of code imediatly and doesnt stop the flow

function hello(){
    console.log("hello")
}
setTimeout(hello,2000) //timeout of 2 sec


setTimeout(() => { console.log("hello")},4000) //time out after 4 sec using arrow fuction