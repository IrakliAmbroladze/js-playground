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
// console.log("first log");
//
// const greet = (name) => {
//   console.log(`Hello ${name}`);
//   return () => {};
// };
// setTimeout(greet("Irakli"), 2000);

// -----------------
//
// 2. This topic is about error handling at different chain point.
// I mean that we can use catch not only at the end of the chain
// but in the middle as well, that gives us possibility to recover chain
// in the process and not to terminate it.
//I show two examples below for the case when the fetching resolves, and when it rejects.
//If fn resolves we use the fetched data, if it rejects, we use default data.
//
//
//e.x 2.1 has an error but is good to show why is it caused. when i created fetchResolvedUser
//and fetchRejectedUser , I assigned to them new Promise and forgot that Promise is an object
//and fetchRejectedUser() would of course cause an error. lets see it. I have to run node index.js
//to see the error "TypeError: fetchResolvedUser is not a function"
//correct version will be ex.2.2

//ex.2.1
// -----------------
//
//
// const defaultUser = {
//   name: "Default user",
// };
//
// const renderUser = (user) => {
//   console.log(`This is ${user.name}`);
// };
//
// const fetchResolvedUser = new Promise((resolve) => {
//   resolve({ name: "Resolved user" });
// });
//
// const fetchRejectedUser = new Promise((_, reject) => {
//   reject();
// });
//
// fetchResolvedUser()
//   .catch(() => defaultUser) // recover here — chain continues
//   .then((user) => renderUser(user));
//
// fetchRejectedUser()
//   .catch(() => defaultUser) // recover here — chain continues
//   .then((user) => renderUser(user));
// -----------------
//
//
// I have created functions that return Promise and this is correct approach
//
// ex.2.2
//
// -----------------
const defaultUser = {
  name: "Default user",
};

const renderUser = (user) => {
  console.log(`This is ${user.name}`);
};

const fetchResolvedUser = () => {
  return new Promise((resolve) => {
    resolve({ name: "Resolved user" });
  });
};
const fetchRejectedUser = () => {
  return new Promise((_, reject) => {
    reject();
  });
};

fetchResolvedUser()
  .catch(() => defaultUser) // recover here — chain continues
  .then((user) => renderUser(user));

fetchRejectedUser()
  .catch(() => defaultUser) // recover here — chain continues
  .then((user) => renderUser(user));
// -----------------
