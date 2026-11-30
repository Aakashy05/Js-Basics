const promise = new Promise((resolve, reject) => {
  const success = false;

  if (success) {
    resolve("Operation Successfull");
  } else {
    reject("Operation Failed");
  }
});

// console.log(promise);

promise
  .then((result) => {
    console.log(result);
  })

  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("Operation Successful");
  });


function getUser() {
    return new Promise((resolve)=>{
        setTimeout(() => {
            resolve({
                id: 1,
                name: "Aakash"
            });
        }, 2000);
    });
}

console.log("Fetching Data");

getUser().then((result)=>{
    console.log(result);
}).catch((error)=>{
    console.log(error);
})

console.log("Data Fetched");


const promise1 = Promise.resolve(10);

promise1
  .then((value) => {
    return value * 2;
  })
  .then((value) => {
    return value * 2;
  })
  .then((value) => {
    console.log(value);
  });
