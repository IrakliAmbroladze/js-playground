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
//  1.3 I can pass several arguments
//
// -----------------

// console.log("first log");
//
// const greet = (name, lastName) => {
//   console.log(`Hello ${name} ${lastName}`);
// };
// setTimeout(greet, 2000, "Irakli", "Ambroladze");

// -----------------
//
//
//  1.4 If argument is passed directly to in (), then fn will be called at once
//  and we won't get an effect of setTimeout.
//
//  In the follwoing example I thought that greet fn would be called and i would have
//  an error. lets see the console. fn is called and also we have an error. lets see
//  in 1.5 i try to avoid error, and still show the problem of immediately calling
//  fn in callback.
//
// -----------------
// console.log("first log");
//
// const greet = (name) => {
//   console.log(`Hello ${name}`);
// };
// setTimeout(greet("Irakli"), 2000);
//
// -----------------
//
// 1.5. The problem was that greet("Irakli") returned undefined and
// setTimeout expected to have a function as the first argument. So I just
// returned an empty fn from greet.
//
// -----------------
console.log("first log");

const greet = (name) => {
  console.log(`Hello ${name}`);
  return () => {};
};
setTimeout(greet("Irakli"), 2000);

// -----------------
