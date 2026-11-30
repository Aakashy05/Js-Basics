const user1 = {
    name : "Aakash",
    age : 25
};

const user2 = user1;

user2.age = 30;
console.log(user1.age);
console.log(user2.age);
//Both variables hold a reference to the same object. JS does not create a new object when we assign user1 to users2.


//Shallow Copy
//If we want to create an independent object
//we can use spread operator
//Example:-
const user3 = {
    name: "Aakash",
    age: 25
}

const user4 = {...user3};

user4.age = 30;

console.log(user3.age);
console.log(user4.age);

//spread operator copies only the first level of properties



