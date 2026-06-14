// 1. I want to demonstrait how arguments are passed to setTimeOut.
// The main point to emphasis is that calling function directly like
// setTimeout(greet("Irakli"), 2000) is a problem as fn is called immediately.
//
// 1.1. demonstrait use of setTimeout

// uncomment the following. show the simple useage of setTimeout
// -----------------
// console.log("first log");
//
// const delay = () => {
//   console.log("delayed log");
// };
// setTimeout(delay, 2000);
// -----------------
//
// 1.2 pass arguments to callback of setTImeout, added as third argument.
//
// -----------------

// console.log("first log");
//
// const greet = (name) => {
//   console.log(`Hello ${name}`);
// };
// setTimeout(greet, 2000, "Irakli");

// -----------------
//
// // 1.3 I can pass several arguments
//
// -----------------

console.log("first log");

const greet = (name, lastName) => {
  console.log(`Hello ${name} ${lastName}`);
};
setTimeout(greet, 2000, "Irakli", "Ambroladze");

// -----------------
