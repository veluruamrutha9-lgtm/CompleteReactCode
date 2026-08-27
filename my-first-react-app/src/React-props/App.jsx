import React, { useState } from 'react'
import Greeting from './Greeting'
export default function App() {
    let[name, setName] = useState("Aishwarya")
    const[count, setCount] = useState(0)
    const update = () => {
            setName("Chandan");
        }
        const Inc = () => {
            setCount(count + 1);
        };
        const Dec = () => {
            setCount(count - 1);
        };
        const Zero = () => {
            setCount(0);
        };

        return (
            <div>
                <h1>Welcome to {name}</h1>
                <button onClick={update}>Change Name</button>
                <h1>The Count value is {count}</h1>
                <br></br>
                <button onClick={Inc}> Count is {count} - Increment</button>
                <button onClick={Dec}>Decrement</button>
                <button onClick={Zero}>Reset</button>
            </div>
        );  
} 