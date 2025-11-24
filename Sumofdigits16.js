// 16. WAP that calculates the sum of digits of a number using a loop(eg: 123 -> 1+2+3=6)

/*let a = 215  
let temp = a
let r, sum = 0
while(temp!==0){
    r = temp%10   // get last digit
    sum = sum + r   // add it to sum
    temp = Math.floor(temp / 10)   // remove last digit or only takes whole number not decimal numbers
} 

console.log("Sum of digits of " + a + " is " + sum)*/ //Done by me



let sum = 0
function sumdigit(num){
    let splitnum = num.toString().split("")
    for(let digit of splitnum){
        sum += Number(digit)
    }
    return sum
}
console.log(sumdigit(243568))