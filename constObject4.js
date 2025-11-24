// 4. Demonstrate a case where a const object can have its properties changed, even though reassignment is not allowed.

const car = {colour : "red", name : "bmw", model: 123, place: "west bengal" }    // car is constant but its properties are mutable. you can make properties too immutable by using object.freeze()
car.colour = "black"
car.owner = "Shreya"
console.log(car)
// car = {colour : "blue", name : "suzuki", model: 1234, place: "odisha"} // Assignment to constant variable error. You can not change the car as it is immutable
// console.log(car)

// const car = Object.freeze({colour : "red", name : "bmw", model: 123, place: "west bengal" })  //can not change properties value too
// car.colour = "black"
// car.owner = "Shreya"
// console.log(car)
