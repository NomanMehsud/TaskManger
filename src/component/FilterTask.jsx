import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFilter } from '../features/task/taskSlice'

const FilterTask = () => {
    const filter = useSelector( (state) => state.task.filter)
    const dispatch = useDispatch()
    console.log(filter)
  return (
    <div className='flex gap-3'>
        <button onClick={() => dispatch(setFilter('all'))} className={`text-white px-2 py-1 ${filter === 'all' ? 'bg-green-600' : 'bg-blue-600'} rounded-md`}>All</button>
        <button onClick={() => dispatch(setFilter('completed'))} className={`text-white px-2 py-1 ${filter === 'completed' ? 'bg-green-600' : 'bg-blue-600'} rounded-md`}>Completed</button>
      </div>
  )
}

export default FilterTask