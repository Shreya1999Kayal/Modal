const callback = (args) => {
    console.log(args)
}
const loadscript = () => {
    setTimeout(()=>{
         console.log("Hi in 1 sec")
    }, 1000)
       setTimeout(()=>{
         console.log("Hi in 100 ms")
    }, 100)
       setTimeout(()=>{
         console.log("Hi in 2 sec")
    }, 2000)
    let c = callback("Harry")

}


loadscript()


