import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decremented, incremented, reset ,increanentByAmount } from './redux/features/counter/counterSlice'

const CounterPage1 = () => {
    const count = useSelector((state)=> state.counter.value)
const dispatch = useDispatch()
     function handleIncreamentClick(){
dispatch(incremented())

 }

 function handleDecreamentClick(){
dispatch(decremented())
 }
  function handleIncreamentByAmount(){
dispatch(increanentByAmount(amount))
 }
  function handleReset(){
dispatch(reset())
 }
 const [amount ,setAmount] = useState(0)
  return (
    <div>
      <button onClick={handleIncreamentClick}>+</button> <br />
    <p>Count :{count}</p> <br />
    <button onClick={handleDecreamentClick}>-</button> <br />
    <button onClick={handleReset}>Reset</button> <br />
 <input
  type="number"
  value={amount}
  onChange={(e) => {
   
    setAmount(e.target.value);
  }}
/> <br />
<button onClick={handleIncreamentByAmount}>Increament by Amount: {amount}</button> <br />
    </div>
  )
}

export default CounterPage1
