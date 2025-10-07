import React from 'react'
import { useSelector } from 'react-redux'

const Mycomponent = () => {
    const count = useSelector( (state) => state.counter.value )
  return (
    <div>
        <h2>{count}</h2>
    </div>
  )
}

export default Mycomponent