// 8. Write a program showing the effect of hoisting in function declarations vs function expressions.

// --- Function Declaration ---
console.log(add()); // Works because of hoisting

function add() {
    return 10+5;
}

// --- Function Expression ---
console.log(expressionFunction()); // ❌ Error: Cannot access 'expressionFunction' before initialization. does not work

var expressionFunction = function() {
    return "Hello from function expression!";
};


