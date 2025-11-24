//Make a function multiply(a,b) that:
// wait 1.5 sec (using setTimeout) then resolves the product of *b

let a = 5, b = 4
let multiply = new Promise((resolve, reject) => {
    setTimeout(resolve, 1500, `Multiply of ${a} and ${b} is ${a * b}`)
})
multiply.then((s) => console.log(s)).catch((f) => console.log(f))

