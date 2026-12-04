import { useState } from "react";

const user = {
    name: "Rahul",
    age: 25,
    role: "Backend Developer",
    salary: 50000
};

function App() {
    const [count, setCount] = useState(0);

    console.log("Component rendered");
    
    return (
        <div>
            {/* <h1>Name : {user.name}</h1>
            <p>Age: {user.age}</p>
            <p>Role: {user.role}</p>
            <p>Salary: {user.salary}</p> */}
            <h1>React Counter</h1>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count+1)}>Increment</button> 
        </div>
    );
}

export default App;

//Virtual DOM
//1. is a lightweight, in memory rep of the desired UI
//2. When a components state changes, react renders the component again, calculates what has changed and commits the necessary updates to the actual DOM.

