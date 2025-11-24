const obj = {color:"red", shape:"circle", mark:"arrow", name:"ob"}
//obj = {color:"black", shape:"square", mark:"line", name:"obj"}  //TypeError: Assignment to constant variable error. reassign of obj not allowed but only to particular property is allowed
obj.color="black"
obj.loc="Salt Lake"
console.log(obj)

const car = Object.freeze({color:"White", model:123, mark:"style", name:"bmw"})
car.color="black"
car.license="yes"

console.log(car)