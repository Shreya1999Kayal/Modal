//21. Write a program to merge two arrays and remove duplicates.
/*let a = [1, 2, 3, 11, 12, 13, 2 ]
let b = [14, 12, 10, 13, 1, 15, 3, 12 ]
let c = [...a,...b]

console.log("After merging 2 arrays : " + c)

let remove = c.filter((num, index)=>{
    if(c.indexOf(num)===index)
    {
        return true
    }
    else{
        return false
    }
})

console.log(remove)*/

//alternative
let numbers = [1, 2, 2, 3, 4, 4, 5];
let uniqueNumbers = new Set(numbers); //set never contains duplicate

console.log(uniqueNumbers); // Set { 1, 2, 3, 4, 5 }

