//Q1: console.log(getDomain("user@gmail.com")) Output:gmail
/*function getDomain(mail)
{
    let m
    if(mail.includes("@"))
    {
        m = mail.split(/[@.]/)
    }
    else {
        m = "Invalid email id"
        return m
    }
    return m[1]
}

console.log(getDomain("shreya@yahoo.com"))*/

//Q2: console.log(removeDuplicates("programming")); Output: "progamin"  using filter, reduce and forof , forin

/* a) uing reduce 
let removeDuplicates = ((str)=>{
    
    let s = str.split("")
    let r = s.reduce((acc, cur, index)=>{
        if(s.indexOf(cur) == index){
            acc.push(cur) 
        }
        return acc
    },[])
    return r.join("")
})

console.log(removeDuplicates("programming"));*/

//b)Using filter
/*let removeDuplicates = ((str)=>{
    let s = str.split("")
    let rd = []

    let f = s.filter((rp, index)=>{
        if(s.indexOf(rp) === index){
            return true
        }
        else {
            return false
        }
      
    })
    return f.join("")
})

console.log(removeDuplicates("swimminnggg"));*/

//c) Using for...of

/*let removeDuplicates = ((str)=>{
    let s = str.split("")
    let arr = []
    for ( let i of s){
        if(!arr.includes(i)){
            arr.push(i)
       }
    }
    return arr
}) 

console.log(removeDuplicates("Swimminnggg"))*/

//d) Using for....in

/*let removeDuplicates = ((str)=>{
    let s = str.split("")
    let arr = []
    for ( let i in s){
        if(!arr.includes(s[i])){
            arr.push(s[i])
       }
    }
    return arr.join("")   
})   

console.log(removeDuplicates("Swimminnggg"))*/

//Q3: let a = [1, 2, 3];  let b = ['a', 'b', 'c']; console.log(zipped(a, b)); Output: [[1, 'a'], [2, 'b'], [3, 'c']]
/*let a = [1, 2, 3];  
let b = ['a', 'b', 'c'];

let zipped = a.map((value, index) => [value, b[index]])
    
console.log(zipped)*/

// Q4: Find common elements between arr1 and arr2.  let arr1 = [1, 2, 3];  let arr2 = [2, 3, 4];
/*let arr1 = [1, 2, 3, 15, 18];  
let arr2 = [2, 3, 4 , 25, 18];
let common = []
for (let i of arr1)
{
    for (let j of arr2){
        if(i === j){
            common.push(i)
        }
    }
}

console.log(common)*/

//Q5: Write a js program to find the eligibility of admission for a professional course based on the following criteria:
//Either, marks in maths>= 65 , marks in physics>=55 and marks in chemistry>=50  or, total in maths and physics >=140
//and total in three subject>=190

/*console.log("Admission for a professional course:")
let mathsno =  75
let physicsno = 77
let chemistryno = 95
let totalmp = mathsno + physicsno
let total = mathsno + physicsno + chemistryno


if (mathsno>= 65 && physicsno>=55 && chemistryno>=50){
    console.log("You are eligible. ");
}
    

else if (totalmp>=140 && total>=190){
    console.log("You are eligible. ");
}

else{
    console.log("You are not eligible. ");
}*/

//Q6 Let you have a function which receives two parameter and calculate the value of   (ab2 +b3 -a5 ) / (a+b) and return it.
// Power of any number is also calculated by another function named as powerCalculator.
// Call the function with argument: a=2, b=-1

function formula(a, b) {
  b2 = powerCalculator(b, 2);
  b3 = powerCalculator(b, 3);
  a5 = powerCalculator(a, 5);
  let f = (a * b2 + b3 - a5) / (a + b);
  return f;
}

function powerCalculator(x, p) {
  let power = 2;
  for (let i = 1; i <= p; i++) {
    power = power * x;
  }
  return power;
}

console.log(formula(2, -1));

//Q7 Write a JS program to input basic salary of an employee and calculate gross salary according to given conditions.
//Basic Salary <= 10000 : HRA = 20%, DA = 80% Basic Salary is between 10001 to 20000 : HRA = 25%, DA = 90%
// Basic Salary >= 20001 : HRA = 30%, DA = 95%

/*let basicsalary = 18000
let gross , hra, da;

if (basicsalary <= 10000){
    hra = 0.20 * basicsalary
    da = 0.80 * basicsalary
    gross = basicsalary + hra + da
}

else if (basicsalary >= 10001 && basicsalary <= 20000){
    hra = 0.25 * basicsalary
    da = 0.90 * basicsalary
    gross = basicsalary + hra + da
}

else{
    hra = 0.30 * basicsalary
    da = 0.95 * basicsalary
    gross = basicsalary + hra + da
} 

console.log(`Basic Salary : ${basicsalary}`)
console.log(`HRA : ${hra}`)
console.log(`DA : ${da}`)
console.log(`Gross : ${gross}`)*/

// Q8. Increase the age of all users in an array of objects.
// Input:  [      { name: "Alice", age: 25 },      { name: "Bob", age: 30 },      { name: "Charlie", age: 22 }  ];
// Expected Output:  { name: "Alice", age: 26 },  { name: "Bob", age: 31 },  { name: "Charlie", age: 23 }

/*let users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 22 }
];

let output = {
  data: users,  // property
  increaseAge() {   // method
    this.data = this.data.map(user => ({
      name: user.name,
      age: user.age + 1
    }));
  }
};

output.increaseAge();  // calling the method
console.log(output.data);*/

// Q9. input - welcome to javascript output - Welcome To Javascript

/*function capitalize(str){
    let s = str.split(" ")
    let word = s.map((initial) => initial[0].toUpperCase() + initial.slice(1))
    return word.join(" ")

}

console.log(capitalize("welcome to javascript"))*/

// Q10 Given array : [10,43,76,28,33],           Expected output: [‘even’, ‘odd’, ‘even’, ‘even’, ‘odd’]

/*let arr = [10,43,76,28,33]
function evenodd(arr){
    let check = arr.map((element) => element%2 === 0 ? 'even' : 'odd')
    return check
}

console.log(evenodd(arr))*/
