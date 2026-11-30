const promise = new Promise((resolve, reject)=>{
    const success = false;

    if(success){
        resolve("Operation Successfull");
    } else {
        reject("Operation Failed");
    }   
})

// console.log(promise);

promise.then(result =>{
    console.log(result);
})

.catch(error =>{
    console.log(error);
})
.finally(()=>{
    console.log("Operation Successful");
    
})