//Write a function checkEven(num) that returns a promise : resolveswith "Even Number" if the number is even and rejects with"Odd Number" if the number is odd

let num1 = 18
let a = new Promise((resolve, reject) =>  {
    if(num1%2 == 0){
        resolve("Even")
    }
    else{
        reject("Odd")
    }
})

a.then((s) => console.log(s)).catch((f) => console.log(f))
