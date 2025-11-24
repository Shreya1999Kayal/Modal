// const arr = ["apple", "melon", "banana"];

// let a = arr.reduce((acc, cur)=> {
//     acc[cur] = cur.length;
//     console.log(acc[cur]);
//     return acc;
// }, {})

// console.log(a)

const arr = ["apple", "melon", "banana"]

function a(acc, cur){
    acc[cur] = cur.length;
    console.log(acc[cur])
    return acc;
}

const parent = arr.reduce(a,{})   //to print in object form and if u ommit it will give only apple

console.log(parent)