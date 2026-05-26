import {useState} from "react";
import "./App.css"

function App(){
  const[input,setInput] = useState("0");

  //add value to screen
  const handleClick = (value)=>{
    setInput(input + value);
  }
  //clear screen
  const clearScreen = ()=>{
    setInput("");
  };
  //calculate value 
  const calculate = ()=>{
    try{
      setInput(eval(input).toString());
    } catch(error){
      setInput("Error");
    }
  };

  return (
    <div className = "calculator">
      <h1>calculator</h1>
      <input type = "text" value = {input} readOnly />
      <div className = "buttons">
        <button onClick ={()=>handleClick("1")}>1</button>
        <button onClick ={()=>handleClick("2")}>2</button>
        <button onClick ={()=>handleClick("3")}>3</button>
        <button onClick ={()=>handleClick("4")}>4</button>
        <button onClick ={()=>handleClick("5")}>5</button>
        <button onClick ={()=>handleClick("6")}>6</button>
        <button onClick ={()=>handleClick("7")}>7</button>
        <button onClick ={()=>handleClick("8")}>8</button>
        <button onClick ={()=>handleClick("9")}>9</button>
        <button onClick ={()=>handleClick("0")}>0</button>
        <button onClick ={()=>handleClick("+")}>+</button>
        <button onClick ={()=>handleClick("-")}>-</button>
        <button onClick ={()=>handleClick("*")}>*</button>
        <button onClick ={()=>handleClick("/")}>/</button>
        <button onClick ={clearScreen}>C</button>
        <button onClick ={calculate}>=</button>
      </div>
    </div>
  )
} 
export default App;