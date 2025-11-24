// 7. Demonstrate shadowing by declaring a variable inside a block that has the same name as an outer variable (with var and let).

var v = 5
let l = 15
{
    var v = 10
    let l = 20
}

console.log("var : " + v)   // 10 because v inside block will get updated because it is only function scope not block scope
console.log("let : " + l)   // 15 because l inside block will not get updated because it is both function scope and block scope. So l inside block will not be accessed / used outside block
