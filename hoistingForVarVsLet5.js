//5. Write a program showing how hoisting works differently for var vs let. Hoisting means declaring and calling without initialisation
var a 
let b
//const c

console.log("Var : " + a)  //undefined
console.log("Let : " + b)  //undefined
//console.log("const : " + c)  //Missing initializer in const declaration error.const need to be intialised



/* using before declaring and initialisation
console.log("Var before declaration: " + a); // ✅ prints undefined (hoisted)
var a = 5;

console.log("Let before declaration: " + b); // ❌ ReferenceError: Cannot access 'b' before initialization
let b = 10;

// console.log("Const before declaration: " + c); // ❌ SyntaxError: Missing initializer in const declaration
const c = 15;

console.log("Var after declaration: " + a); // 5
console.log("Let after declaration: " + b); // 10
console.log("Const after declaration: " + c); // 15*/
