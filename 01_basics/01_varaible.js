const accountId = 123456
let accEmail="ranajitchoudhury@gmail.com"
var accPassword="Ranajit123"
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
