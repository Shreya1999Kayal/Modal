// 1. Write a program to demonstrate how var, let and const behave differently when declared inside a loop.

let a = [1, 2, 3, 4, 5, 6, 7]
for (let i in a) {
    var v = a[i] * a[i]      //value of array
    let l = 2 * a[i]
    const c = a[i]
    console.log("iteration : " + i)
    console.log("var : " + v)
    console.log("let : " +l)
    console.log("const : " +c)
}

console.log("var outside scope : " + v)  //var is accessible outside scope from anywhere in the code
// console.log("let outside scope: " + l)   //let is not accessible outside scope from anywhere in the code
// console.log("const outside scope: " + c)  //const is not accessible outside scope from anywhere in the code

