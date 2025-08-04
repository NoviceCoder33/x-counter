import React, { useState } from 'react'

export default function Counter() {
    const [number,setNumber] = useState(0);
const increase=()=>{
  setNumber(prev=>prev+1);
}
const decrease=()=>{
 setNumber(prev=>prev-1);
}

  return (
    <div>
        <h1>Counter App</h1>
        <p>Count:  {number}</p>
        <div style={{display:"flex",gap:3}}>
            <button onClick={increase}>Increment</button>
            <button onClick={decrease}>Decrement</button>    
        </div>
    </div>
  )
}
