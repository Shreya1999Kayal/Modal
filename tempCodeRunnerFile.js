
let a = new Promise((resolve, reject) => {
  resolve();
});

a.then(() => console.log(true)).catch(() => console.log(false));

console.log(a);