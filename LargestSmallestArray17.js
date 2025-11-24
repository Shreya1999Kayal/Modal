// 17. Write a program that finds the largest and smallest elements in an array
let a = [12, 5, 888, 65, 7, 2, 199, 99]
// console.log("Largest element of array ", Math.max(...a))
// console.log("Smallest element of array ", Math.min(...a))

let max = a.reduce((acc, curr)=> {
    let maximum = curr>acc?curr:acc
    return  maximum } , a[0] )

console.log("Largest element of array : ", max)


let min = a.reduce((acc,curr)=>curr<acc?curr:acc,a[0])
console.log("Smallest element of array : ", min)
