import React from 'react'

const Todoitems = ({ todo,onDelete }) => {
  return (
    <div>
      <h4>{todo.title}</h4>
      <p>{todo.desc}</p>
      <button className='btn btn btn-small'onClick={onDelete}>Delete</button>
    </div>
  )
}

export default Todoitems
