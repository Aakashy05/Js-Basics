const arr = [1,2,3,4,5];

const result = arr.map((num) =>{
    return num*2;
});

// console.log(result);



const users = [
    { id: 1, name: "Rahul", age: 25 },
    { id: 2, name: "Amit", age: 28 },
    { id: 3, name: "Priya", age: 24 }
];

const names = users.map(user => user.name);
// console.log(names);

const updatedUser = users.map((user) =>{
    if(user.id == 2){
        return {...user, name: "Aakash"};
    }

    return user;
});

// console.log(updatedUser);

const numbers = [2,4,6,7,8,9,10];

const output = numbers.filter((value)=>{
   return value%2==0;
})

console.log(output);


