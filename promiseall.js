let a = true
function hello() {
  return new Promise((resolve, reject) => {
    if (a) {
      resolve("yes1");
    } else {
      reject("Error");
    }
  });
}

let f1 = hello();
let f2 = new Promise((resolve, reject) => {
  resolve("Yes2"); //gives value it will return that 
});


let f3 = new Promise((resolve, reject) => {
  resolve("Yes3"); //gives value it will return that 
});

Promise.all([f1, f2, f3]).then((message) => console.log(message)).catch((error) =>{
  console.log(error)
})