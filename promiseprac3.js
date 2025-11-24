//create a promise that randomly: resolves with "success" , rejects with "Error" . Use.then() and .catch()to handle both cases.
let rand = Math.floor(Math.random()*2)

let a = new Promise((resolve, reject) =>  {
    if(rand == 0){
           resolve("Success")
    }
    else{
        reject("Failed")
    }
        
})

a.then((s) => console.log(s)).catch((f) => console.log(f))
