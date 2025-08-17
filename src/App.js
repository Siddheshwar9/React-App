import './App.css';
import Header from "./MyComponents/Header";
import Todos from "./MyComponents/Todos";//rafc ke wajah se import ke wajah se ise curly braces me daalna pad rha kyuki ye default nhi hai acc to code with harry but ab work karta hai without braces //
import Footer from "./MyComponents/Footer";
import AddTodo from "./MyComponents/AddTodo";
import { useState } from "react";

function App() {
  let initTodo;
  if(localStorage.getItem("todos")===null){
    initTodo = [];
  }
  else {
    initTodo = JSON.parse(localStorage.setItem("todos"));
  }
  const [todos, setTodos] = useState([initTodo]);

  const addTodo = (title, desc) => {
    console.log("Adding todo:", title, desc);

    let sno;
    if (todos.length === 0) {
      sno = 1;
    } else {
      sno = todos[todos.length - 1].sno + 1;
    }

    const myTodo = {
      sno: sno,
      title: title,
      desc: desc
    };

    setTodos([...todos, myTodo]);   // ✅ update state
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const onDelete = (todo) => {
    console.log("i am on delete", todo);
    setTodos(todos.filter((e) => {
      return e !== todo;
    }))
  }

  return (
    <>
      <Header searchbar={false} />
      <AddTodo Submit={addTodo} />   {/* ✅ pass addTodo */}
      <Todos todos={todos} onDelete={onDelete} />
      <Footer />
    </>
  );
}

export default App;
