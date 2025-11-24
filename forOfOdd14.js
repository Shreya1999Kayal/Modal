//14. WAP that iterates through an array of numbers and prints only the odd numbers using a for ... of loop.

let arr = [17, 9, 58, 57, 3, 14, 18]

console.log("Odd numbers from array")
for(let i of arr){
    if(i%2 !== 0){
        console.log(i)
    }
}