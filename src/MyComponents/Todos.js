import React from 'react'
import Todoitems from "../MyComponents/Todoitems";

const Todos = ({ todos,onDelete }) => {
  return (
    <div className="container">
      <h3 className="text-center my-3">Todos List</h3>
      {todos.length === 0 ? "No Todos to display" :
        todos.map((todo) => {
          return <Todoitems todo={todo} key={todo.sno} onDelete={onDelete}/>
        })
      }
    </div>
  )
}

export default Todos
