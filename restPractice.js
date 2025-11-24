//1. Using rest to add 2 values to an array 
/*let a = [1,2,3,4,5]
let together=(...item)=>{
    item.push(12,13)
    return item
}


console.log(together(...a))*/

//2. Write a program to demonstrate how var, let and const behave differently when declared inside a loop.

/*function one(...a) {
    for (let i in a) {
        var v = a[i] * a[i]      //value of array
        let l = 2 * a[i]
        const c = a[i]
        console.log("iteration : " + i)
        console.log("var : " + v)
        console.log("let : " + l)
        console.log("const : " + c)
    }
    console.log("var : " + v)
    //console.log("let : " + l)
    //console.log("const : " + c)
}

console.log(one(1, 2, 3, 4, 5))*/

// 2. Create a program that shows the difference between function scope of var and block scope of let.

/*var v = 10
let l = 5
let funcscope = (...a)=>{
    var v = a
    console.log(`var inside function scope - ${v} `)
}

funcscope(20,40)
{
        let l = 25
        console.log(`let inside block scope - ${l} `)
}

console.log(`var outside function scope - ${v} `) //10
console.log(`let outside block scope - ${l} `)  //5   */

// 6. Create a program where accessing a let variable before declaration throws a tdz (Temporal Dead Zone) error .

/*function tdz(...item){
    console.log(tv)
    var tv = item
    console.log(tl)
    let tl = item * 2
}

tdz(10, 20, 30)   // output : undefined */

//10. Use switch to build a simple calculator that can perform addition, subtraction, multiplication, and division.

/*let calculator = (...item)=>{
    
switch(a){
    case '+' :
        value = num1 + num2
        break
    case '-' :
        if(num1 > num2){
            value = num1 - num2
        }
        else{
            value = num2 - num1
        }
        break
    case '*' :
        value = num1 * num2
        break
    case '/' :
        value = num1 / num2
        break
    case '%' :
        value = num1 % num2
        break
    default:
        value = 'NAN'   
}
console.log(a + " : " + value)

}

calculator(a = '/', num1 = 50, num2 = 10) */






