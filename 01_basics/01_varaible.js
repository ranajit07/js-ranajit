const accountId = 123456 //const is block scoped and cannot be reassigned. It is used for variables that should not change.
let accEmail="ranajitchoudhury@gmail.com" //let is block scoped and can be reassigned. It is used for variables that may change.
var accPassword="Ranajit123" //var is function scoped and can be reassigned. It is used for variables that may change, but it is generally recommended to use let or const instead of var.
accountCity="Kolkata"
let accState

/*
prefer not to use var as it is function scoped and can lead to unexpected behavior. Use const for variables that won't change and let for variables that will change.


*/


// accountId=789012
accEmail="rc@gmail.com"
accPassword="Rc123"
accountCity="Bangalore"

console.log(accountId)
console.table([accountId,accEmail,accPassword,accountCity,accState])


