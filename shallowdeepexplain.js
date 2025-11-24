//Shallow copy copies only the outer structure, not the nested objects.

/*const obj1 = { a: { v: 0 }, b: { c: 0 } };
const obj2 = Object.assign({}, obj1);
console.log(obj2, "ob2");

obj2.b.c= 3;
console.log(obj1, "2nd");
console.log(obj2, "2nd");*/

/*const obj1 = { a: 1, b: { x: 10 } };

const obj2 = { ...obj1 }; // Shallow copy (spread)

obj2.b.x = 50;

console.log(obj1.b.x);*/

//Deep copy creates a completely independent clone — including nested objects.

/*const obj1 = { a: 1, b: { x: 10 } };

const obj2 = JSON.parse(JSON.stringify(obj1)); // Deep copy

obj2.b.x = 50;

console.log(obj1.b.x);*/