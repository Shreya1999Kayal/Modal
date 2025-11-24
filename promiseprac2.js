//Create 2 promises - one resolves in 1 sec , the other in 2 seconds . Use new promise to show which finishes first

let a = new Promise((resolve, reject) =>  {
    setTimeout(resolve,1000,"Resolve promise in 1s ")
})
let b = new Promise((resolve, reject) =>  {
    setTimeout(resolve,2000,"Resolve promise in 2s ")
})


a.then((s) => console.log(s)).catch((f) => console.log(f))
b.then((item) => console.log(item)).catch((error) =>console.log(error))
