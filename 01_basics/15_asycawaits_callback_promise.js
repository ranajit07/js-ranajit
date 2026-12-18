//Asyncronous code exeecution allow to execute next intruction of code imediatly and doesnt stop the flow

function hello(){
    console.log("hello")
}
setTimeout(hello,2000) //timeout of 2 sec


//setTimeout(() => { console.log("hello")},4000) //time out after 4 sec using arrow fuction


console.log("first action")
console.log("second action")
setTimeout(() => { console.log("this wait but next line will execute")},2000) //time out after 4 sec using arrow fuction
console.log("third action")
console.log("forth  action")


////////////////////Callbacks ////////////////////
//callbacks are the function which is passed as an argument to another fuction  (recusrive)

function sum(a ,b){
    console.log( a + b)
}

function caluclator(a ,b ,sumCallback){  // sumcallback is fuction variable name passing sum as fuction that needs to be called
    sumCallback(a,b)
    
}

caluclator(1,6,sum)



//callback hell
// callback hell : Nested callback stacked below one anaother forming a pyramid stucture (pyramid of doom)
// this style of programming is very difficult to underastand and manage

function getData(dataID, getnextData){
    setTimeout(()=>{
        console.log("data waited for 2 sec",dataID)
        if(getnextData){
            getnextData();
        }
        },2000)

}

///getData(333)

/// but let say i need data1 then (wait for 2 sec) data 2  and then (wait for 2 sec) data 3 
/// we can't not do 
// getData(333) 
// getData(444)
//getData(555)  --> output will give simioutanously as 2 sec timeout will trigger the second command of data and same for other

/// if get next data is given as fuction to call 
//getData(333,getData(444)) // we can't give in this manner as callback we can't mention is fuction rather create fuction as arrow

// getData(333 , ()=>{
//     getData(444);
// });

/// this is called callback hell as this the way which  nested  fuction call  to solve this we use promise
getData(333, () => {
    getData(444, () => {
        getData(555,()=>{
            getData(666)
        });
    })
})

//Promise are eventual compleation of task its an Object in JS
// solution for callback hell
 //let promise = new Promise(resolve: (value :any) => {...})
//resolve  and reject are callback provided by JS

//Promise --> pending state ,fullfiled state , reject state

const promise = new Promise((resolve) => {
    console.log("this is a promise")
    resolve(123)
})

const promise_reject = new Promise((resolve, reject) => {
    console.log("this promise will be rejected")
    reject("rejected")
})

promise_reject.catch((error) => {
    console.log("promise rejected:", error)
})


function getData_promise(dataID, getnextData){
    return new Promise((resolve)=>{
    setTimeout(()=>{
        console.log("data waited for 5 sec",dataID)
        resolve();
        if(getnextData){
            getnextData();
        }
        },5000)

    })
    
}

getData_promise(123)


//.then() and .catch()

const getPromiss = () => {
    return new Promise((resolve, reject)=>{
        console.log("promise krche - bacha pass hobe");
        //resolve("beche gache");
        reject("ready thako")
    });
};

const promise1 = getPromiss();
promise1
    .then(() => {
        console.log("maar khabe na")
    })
    .catch((error) => {
        console.log("maar khabe -paacha laal hobe:", error)
    });




function getData_p1(dataID, ){
    return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        console.log("data waited for 10 sec",dataID)
        resolve("success");
        },10000)

    })
    
}

getData_p1(111).
then((result)=>{
    return  getData_p1(222);
}).then((result)=>{
    return  getData_p1(333);
}).then((result)=> {
    console.log(result)
})



/// Async Await -
//async function always retruns a Promise
// async function myfunc(){.......}
// await pause the execution of its sourranding async until the promise is setteled

async function hello() {
    // writr the asyck methd that need to be called and promise is returned

    await  getData_p1(563)
    
}
/* hello
mulyi 
ttjjf*/


