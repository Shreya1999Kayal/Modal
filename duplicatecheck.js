let a = ["banana", "orange", "cherry", "banana","pineapple", "pineapple", "cherry", "orange"]

let b = a.reduce( (acc, curr) =>{
    if(!acc.includes(curr))
    {
        acc.push(curr)
       
    }
    return acc;

}, [])

b.sort()
console.log(b)