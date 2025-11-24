//10. Use switch to build a simple calculator that can perform addition, subtraction, multiplication, and division.

let a = '-'

let value, num1 = 0, num2 = 0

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