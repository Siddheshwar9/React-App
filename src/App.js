import logo from './logo.svg';
import './App.css';
import Header from "./MyComponents/Header";
import Todos from "./MyComponents/Todos";//rafc ke wajah se import ke wajah se ise curly braces me daalna pad rha kyuki ye default nhi hai acc to code with harry but ab work karta hai without braces //
import Footer from "./MyComponents/Footer";

function App() {
  let myvariable = 345;
  return(
    <>
      <Header title="My Todos List" searchbar={true}/>
      <Todos/>
      <Footer/>
    </>
  );
}

export default App;
