
//PART 1
//Q1
let num = Number("123");
console.log(num + 7); // 130

//Q2
function checkFalsy(value) {
  if (!value) {
    return "Invalid";
  }
  return value;
}

console.log(checkFalsy(0)); 
//Q3
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  console.log(i); // 1, 3, 5, 7, 9
}
//Q4
let arr = [1, 2, 3, 4, 5];
let evens = arr.filter(num => num % 2 === 0);

console.log(evens); // [2, 4]
//Q5
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let merged = [...arr1, ...arr2];

console.log(merged); // [1, 2, 3, 4, 5, 6]
//Q6
function getDay(num) {
  switch (num) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid day";
  }
}

console.log(getDay(2)); 
//Q7
let words = ["a", "ab", "abc"];
let lengths = words.map(str => str.length);

console.log(lengths); // [1, 2, 3]

//Q8
function checkDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  }
  return "Not divisible by both";
}

console.log(checkDivisible(15)); 
//Q9
const square = (num) => num * num;

console.log(square(5)); // 25

//Q10
function formatPerson({ name, age }) {
  return `${name} is ${age} years old`;
}

const person = { name: "John", age: 25 };
console.log(formatPerson(person)); 
//Q11
function sum(...nums) {
  return nums.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3, 4, 5)); // 15
//Q12
function delayedSuccess() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Success"), 3000);
  });
}

delayedSuccess().then(console.log);
//Q13
function findLargest(arr) {
  return Math.max(...arr);
}

console.log(findLargest([1, 3, 7, 2, 4])); // 7
//Q14
function getKeys(obj) {
  return Object.keys(obj);
}

console.log(getKeys({ name: "John", age: 30 })); 
//Q15
function splitWords(str) {
  return str.split(" ");
}

console.log(splitWords("The quick brown fox"));


//////////////////////////////////////////////////////////////////////////////

//PART2 

//Q1
// forEach

// *Works only with arrays.

// *You cannot use break or continue.

// *Always returns undefined.

// *Good for simple looping when you don’t need to stop the loop.

// Example:

// [1, 2, 3].forEach(n => console.log(n));

//BUT
// for…of

// *Works with any iterable (arrays, strings, maps, sets).

// *Allows break, continue, and return.

// *More flexible than forEach.

// Example:

// for (let n of [1, 2, 3]) {
//   if (n === 2) continue;
//   console.log(n);
// }

// When to use?

// *Use forEach → simple array iteration with no need to interrupt.

// *Use for…of → when you need more control (break/continue) or when working with more than just arrays.


//Q2
// **Hoisting

// *JavaScript moves variable and function declarations to the top of their scope before execution.

// Example:

// console.log(a); // undefined
// var a = 5;


// *The declaration is hoisted but the value is not.

// **Temporal Dead Zone (TDZ)

// *A period where a variable is inside the scope but cannot be accessed yet.
// Applies to let and const.

// Example:

// console.log(x); // ReferenceError (TDZ)
// let x = 10;


//Q3
// **== (loose equality)

//* Compares values after type coercion (automatic type conversion).

// Example:
// 5 == "5"  // true

//** */ === (strict equality)

// *Compares both value and type with no conversion.

// Example:
// 5 === "5" // false

// **Summary:

// *Always prefer === because it avoids unexpected type conversions.


//Q4
// How try-catch works

// Code inside try is executed.

// If an error occurs, execution jumps to catch.

// Code after catch continues normally.

// Example:

// try {
//   throw new Error("Something went wrong");
// } catch (err) {
//   console.log(err.message);
// }

// Why it is important in async operations

// Errors in asynchronous code (like promises or async/await) may occur later, not immediately.

// Example:

// async function test() {
//   try {
//     await Promise.reject("Error!");
//   } catch (err) {
//     console.log(err);
//   }
// }
// test();


// Without try…catch, unhandled promise rejections could crash the program or cause hidden bugs.



//Q5
// Type Conversion (explicit)

// A manual conversion done by the programmer.

// Example:

// Number("123"); // 123
// String(50);    // "50"

// Type Coercion (implicit)

// JavaScript automatically converts types during operations.

// Example:

// "5" + 5  // "55"  (string)
// "5" - 2  // 3     (number)