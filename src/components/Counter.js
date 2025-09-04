
import React,{useState} from 'react'
function Counter() {
     const[count,setCount]=useState(0);
    
  return (
    <div>
      <h1>Count:{count} </h1>
      <button onClick={()=>setCount(count+1)}>increment</button>
      <button onClick={()=>{if(count >0){setCount(count-1)}}}>decrement</button>

    </div>

  )
}

export default Counter
