// Simple promise that resolves after a given time
const tOut = (t) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`Completed in ${t}`)
        }, t)
    })
}

// Array contains some time duration
const durations = [1000, 2000, 3000]

const promises = []  // Empty array

durations.map((duration) => {

    // Calling the async function timeout(), so 
    // at this point the async function has started
    // and enters the 'pending' state 
    // pushing the pending promise to an array.
    promises.push(tOut(duration))
})

console.log(promises)

// Passing an array of pending promises to Promise.all
// Promise.all will wait till all the promises get resolves
// and then the same gets resolved.
Promise.all(promises).then(response => console.log(response))

// It prints after previous promises gets resolved
// ["Completed in 1000", "Completed in 2000", "Completed in 3000"]