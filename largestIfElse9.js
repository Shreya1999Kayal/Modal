//9.Write a program that finds the largest of 3 nos using only if-else(no Math.max)
//using for and if
// let a =[51,82,73]

// let max = a[0] 
// for(let i = 1; i<a.length; i++){
//     if(max<a[i]) {
//         max = a[i]
//     }

// }

// console.log("Largest Number among 3 nos : " + max)

//using math.max
// let a =[51,82,73]
//  console.log("Largest Number among 3 nos : " + Math.max(...a))

let a =[51,822,173]
let max
if(a[0] >= a[1] && a[0] >= a[2] )
{
    max = a[0]
}

else if(a[1] >= a[0] && a[1] >= a[2] )
{
    max = a[1]
}

else{
    max = a[2]
}

console.log("Largest Number among 3 nos : " + max)

