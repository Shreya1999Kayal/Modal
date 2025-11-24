//Create a promise that resolves with "success" if isSuccess = true and rejects if isSuccess = false.
let isSuccess = true 
let a = new Promise((resolve, reject) =>  {
    if(isSuccess){
        resolve("Success")
    }
    else{
        reject("Failed")
    }
})

a.then((s) => console.log(s)).catch((f) => console.log(f))
