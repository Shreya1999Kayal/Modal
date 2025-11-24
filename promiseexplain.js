//Promise
console.log("Start")
function test(){
    return Promise.resolve("Hello");
}

test().then(res => console.log(res))
console.log("End")
/*let a = new Promise((resolve, reject) => {
  resolve(); //no value so undefined by default, if yo give value it will return that 
});

a.then(() => console.log(true)).catch(() => console.log(false));  

console.log(a);*/

/*let a = new Promise((resolve, reject) => {
  resolve("Shreya"); //gives value it will return that 
});

a.then((item) => console.log(item)).catch(() => console.log(false));  

console.log(a);*/


/*let a = true;

function hello() {
  return new Promise((resolve, reject) => {
    if (a) {
      resolve("Hello Boys");
    } else {
      reject("By");
    }
  });
}

let c = hello();

c.then((message) => console.log(message)).catch((error) =>
  console.log(error)
)*/
/*let a = true;

function hello(message, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (a) {
        console.log(message);
        resolve();
      }
    }, delay);
    console.log("After SetTimeOut");
  });
}

let b = hello("Task 1", 1000);

b.then(() => hello("Task 2", 1000)).then(() => hello("Task 3", 2000));*/