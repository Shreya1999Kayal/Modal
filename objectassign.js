const target = { a:1, b:2}
const source = { b:4, c:5}
const returnedtarget = Object.assign(target, source)
const returnedsource = Object.assign(source, target)
console.log(returnedtarget)
console.log(returnedsource)
console.log(returnedtarget === target)