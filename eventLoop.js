//event loop-> allows JS to perform async, non-blocking operations despite having single thread execution model.
//[JS Engine(Call Stack and Memory Heap)]->[Runtime APIs(setTimeout(), fetch(), I/O operations)]->[Task Queue(Timer Callback Events)]->[Microtask Queue(promise callbacks, async/await)]


// 1. Execute synchronous code
// Until the call stack becomes empty

// 2. Drain the microtask queue
// Execute all pending microtasks

// 3. Execute the next task
// Then check microtasks again

// This cycle continues


// console.log("A");

// setTimeout(()=>{
//     console.log("B");    
// },2000);

// Promise.resolve().then(()=>{
//     console.log("C");
// })

// console.log("D");


console.log("A");

setTimeout(() => {
    console.log("B");
    
}, 2000);

const start = Date.now();

while(Date.now()-start <5000){

}

console.log("C");



