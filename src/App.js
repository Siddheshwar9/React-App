import './App.css';
import Header from "./MyComponents/Header";
import Todos from "./MyComponents/Todos";//rafc ke wajah se import ke wajah se ise curly braces me daalna pad rha kyuki ye default nhi hai acc to code with harry but ab work karta hai without braces //
import Footer from "./MyComponents/Footer";
import { useState } from "react";

function App() {
  const onDelete=(todo)=>{
    console.log ("i am on delete",todo);
    setTodos(todos.filter((e)=>{
      return e!==todo;
    }))

  }
  const [todos,setTodos]=useState([
    {
      sno:1,
      title: "Go To the market",
      desc: "You need to go to the market to get this job done1"
    },
     {
      sno:2,
      title: "Go To the mall",
      desc: "You need to go to the market to get this job done2"
    },
     {
      sno:3,
      title: "Go To the ghat",
      desc: "You need to go to the market to get this job done3"
    },
  ])
  return(
    <>
      <Header searchbar={false}/>
      <Todos todos={todos} onDelete={onDelete}/>
      <Footer/>
    </>
  );
}

export default App;
