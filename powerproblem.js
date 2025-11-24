//Q : Let you have a function which receives two parameter and calculate the value of   (ab2 +b3 -a5 ) / (a+b) and return it. 
//Power of any number is also calculated by another function named as powerCalculator.   
//Call the function with argument: a=2, b=-1

// Function to calculate power
function powerCalculator(base, exponent) {
  return Math.pow(base, exponent);
}

// Function to calculate the given expression
function calculateExpression(a, b) {
  let numerator = (a * powerCalculator(b, 2)) + powerCalculator(b, 3) - powerCalculator(a, 5);
  let denominator = a + b;

  return numerator / denominator;
}


let result = calculateExpression(2, -1);
console.log("Result:", result);