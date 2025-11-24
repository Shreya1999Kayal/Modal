// let a = " Shreya. "
// console.log(a.length)

// let b = a.trim()
// console.log(b.length)

// let c = a.replace("Shreya", "Sonai")
// console.log(c)

// let r = a.replace(" ", "")
// console.log(r)

/*let destructuring = [1,2,3,4,5,6,7]
let [b, c, s, h] = destructuring
console.log(b)
console.log(destructuring[4])
console.log(s)*/

//object destructuring
let a = {
  name: "Shreya",
  address: {
    place: "DH",
    pin: 123,
  },
  menu: {
    food: "rice",
  },
};

let { name, address, menu } = a;
console.log(menu)
let { food } = menu;
console.log(food);
let {place} = address
console.log(place)
