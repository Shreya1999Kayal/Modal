// 22. Write a program to find all even numbers from an array using filter
//filter() creates a new array containing elements that satisfy the condition.
console.log("Even Numbers from array using filter")
let a = [4, 77, 58, 2, 9, 14, 66, 13]
let b = a.filter((number)=>number%2===0)
console.log(b)