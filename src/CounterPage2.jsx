import React from 'react'
import { useSelector } from 'react-redux'

const CounterPage2 = () => {
      const count = useSelector((state)=> state.counter.value)
  return (
    <div>
      Count value on Counter on page 2 = {count}
    </div>
  )
}

export default CounterPage2
