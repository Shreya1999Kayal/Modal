// let a = 12;

// if (a === 12 && a < 13) {
//   console.log(true);
// } else {
//   console.log(false);
// }
// if (a === 12 || a > 13) {
//   console.log(true);
// } else {
//   console.log(false);
// }

// let a = 62.6
// if(a>60 && a<50 || a<=65){
//     console.log("B+")
//     }
// else{
//     console.log("C+")
// }

// let a = 65
// if(a%2===0){
//     console.log("Even")
//     }
// else{
//     console.log("Odd")
// }

// let a = 2000
// if(a%4===0 && a%100!=0){
//     console.log(a + " is a leap year")
//     }
// else if(a%400==0){
//     console.log(a + " is a leap year")
// }

// else{
//     console.log(a + " is not a leap year")
// }

//electricity bill Calculator
let unit = 600
let total
if(unit<=100){
    total = 5 * unit
   }
else if(unit>100 && unit <= 300){
    total = 7 * unit
}

else{
    total = 10 * unit
}

 console.log(total + " is the amount of electricity bill.")

// console.log(`Electricity Bill : ${total}`)

