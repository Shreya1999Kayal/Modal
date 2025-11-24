let a = [1, 2, 3, 3, 4, 4, 5];
let b = [];

 let c = (a)=>{
for (let i in a) {
  
    if (!b.includes(a[i])) {
      b.push(a[i]);
    }
  
}
return b
}

console.log(c(a))
