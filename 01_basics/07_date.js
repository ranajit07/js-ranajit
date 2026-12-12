//Dates

let newDate = new Date();
console.log(newDate);
console.log(newDate.toString()); // will give the string representation of the date object ----> Tue Dec 11 2024 00:00:00 GMT+0000 (Coordinated Universal Time)
console.log(newDate.toDateString()); // will give the string representation of the date object in date format ----> Fri Dec 11 2026
console.log(newDate.toTimeString()); // will give the string representation of the date object in time format ---> 14:42:27 GMT+0000 (Coordinated Universal Time)
console.log(newDate.toLocaleString()); // will give the string representation of the date object in local format ----> 12/11/2024, 12:00:00 AM
console.log(newDate.toLocaleDateString()); // will give the string representation of the date object in local date format ----> 12/11/2024
console.log(newDate.toLocaleTimeString()); // will give the string representation of the date object in local time format ----> 12:00:00 AM


let newDate1 = new Date(2024, 11, 11, 10, 30, 0) // year, month (0-11), day, hour, minute, second //mm//dd/yyyy , hh:mm:ss
console.log(newDate1.toLocaleString()); // will give the string representation of the date object in local format ----> 12/11/2024, 10:30:00 AM


const date = new Date(2026, 11, 5); // December 5, 2026 (months are 0-indexed)
// With slashes: "05/12/2026"
const dd_mm_yyyy = new Intl.DateTimeFormat('en-GB').format(date);

// Without separators: "05-12-2026"
const ddmmyyyy = dd_mm_yyyy.replaceAll('/', '-');

console.log(ddmmyyyy); // Output: "05122026"