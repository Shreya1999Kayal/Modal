// const a = [2, 4, 6];

// function sum2(acc, x) {
//   return acc + x;
// }

// const sum = a.reduce(sum2, 0);

// console.log(sum);

const arr = ["banana", "orange", "cherry"];

// let a = arr.reduce((acc, cur) => {
//   acc[cur] = cur.length;
//   return acc;
// }, {});

// console.log(a);

// const a = [2, 4, 6];

// // Use reduce to calculate the sum
// const sum = a.reduce((acc, x) => acc + x, 0);

// console.log(sum);

// let a = arr.reduce(function (acc, cur) {
//   acc[cur] = cur.length;
//   return acc;
// }, {});

// console.log(a);

// let a=()=>{

// }

// function hello(){

// }

// a(hello())

// let a=()=>{
//     return function hello(){

//     }
// }

// function hello(){
//     return a=()=>{

//     }
// }

// function (){

// }


function parent(item) {
  return item;
}

function child(item) {
  return item;
}

console.log(parent(child("Nill")));
