// 3. Write a program to prove that re-declaring variable with var works, but not with let or const.
var a = 11
var a = 12
let b = 13
// let b = 14   //'b' has already been declared error. So redeclaration of let not possible
const c = 15
//const c = 16   //Identifier 'c' has already been declared error. So redeclaration of const not possible

console.log("Variable : " + a)  // redeclaration of variable possible
console.log("Let : " + b)
console.log("Constant : " + c)