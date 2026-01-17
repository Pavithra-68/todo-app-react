import "./App.css";
import {useState} from 'react';
import AddTaskContainer from "./Components/AddTaskContainer";
import TodoContainer from "./Components/TodoContainer";
function App() {
  const [task, setTask] = useState("");
  const [todos,setTodo]=useState([]);
  function writeTodo(e){
    setTask(e.target.value);
  }
  function addTodo(){
     if(task!=''){
      setTodo((prevTodo)=>[...prevTodo,task]);
      setTask('')
      
     }
  }
  function deleteTodo(todoIndex){
    setTodo((prevTodo)=>prevTodo.filter((prevTodo,prevTodoIndex)=>{
      return prevTodoIndex !=todoIndex
    })
  )
  }
  return (
    <main>
      <h1>To Do List</h1>
      <AddTaskContainer task={task} writeTodo={writeTodo} addTodo={addTodo}/>
      <TodoContainer todos={todos} deleteTodo={deleteTodo}/>
    </main>
  );
}

export default App;
