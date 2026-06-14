// 1. demonstrait use of setTimeout

// I have to uncomment the following

console.log("first log");

const delay = () => {
  console.log("delayed log");
};
setTimeout(delay, 2000);
