import React, {useState} from 'react'
import './counter.css'

const counter = () => {
    const [count, setcount]= useState(0);
  return (
    <div className='counter-parent'>
        <p>You have Clicked {count} times</p>
        <button onClick={()=>{setcount(count+1)}}>Click Me1</button>
    </div>
  )
}

export default counter