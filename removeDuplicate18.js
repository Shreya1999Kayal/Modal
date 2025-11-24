//18. Write a program that removes all duplicate elements from an array.
let a = [11, 11, 12, 13, 14, 15, 13, 16, 14, 17, 17]

let b = a.filter((num, index)=>{
    if(a.indexOf(num)===index)
        return true
    else 
        return false
    
})

console.log(b)

