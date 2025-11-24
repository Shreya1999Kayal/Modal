//19. Wrte a program to find the sum and average of all numbers in an array.
let a =[1, 5, 3, 2, 12, 1]
let b = a.reduce((acc, curr)=>acc+curr,0)
console.log("Sum of all elements of the array :  " + b)
let avg = b/a.length
console.log("Average of all elements of the array :  " + avg)



