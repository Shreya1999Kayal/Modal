console.log('This is promise');

let prom1 = new Promise((resolve, reject) =>{
    let r = Math.random();
    if(r < 0.5){
        console.log("Rejected Data");
        reject("Random No is less than 0.5")
    }
    else{
        setTimeout( () => {
            console.log("Resolved Data")
            resolve("Random No is more than 0.5")
    }, 1000)
   } 
})

prom1.then((a) => {
    console.log(a)
}).catch((b) => {
    console.log(b)
})