// 2. Create a program that shows the difference between function scope of var and block scope of let.
// let a = ()=>{
//     var b = 5
// }

var b  //globally declared now it is accessible
function variable(){
    // var c = 5   //var is function scope and not block scope. so accessible outside block but not accessible outside function
    b = 6
    console.log("inside function-scope :  " + b)  
    return b
}

variable()
// console.log(c)  // var declared inside function can not be accessed from outside the function because function is independent and function-scope
// console.log(variable())
console.log("outside function scope :  " + b)  


{
    let l = 10
    console.log("inside block : " + l)

}

// console.log("outside block : " + l)  // outside block let is not accessible because let is block-scope