//iife --Immedialtely invoked fuction expression

//()() --to remove the global data pollution 


///Why Use an IIFE?

///• Private scope: Variables defined inside stay hidden from the outside world and avoid polluting the global scope.
///• One-off setup: Runs initialization logic once without leaving extra function names behind.
///• Computed constants: Lets you use multi-line logic or if/switch blocks to calculate a value for a const.
///• Async code: Lets you run await inside a synchronous block.


(function hello(){
    console.log("hello world")
})();  // -- semicolon to end

((name)=> {
    console.log(`hello ${name}`)
})("ranajit");