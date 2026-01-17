import React, { useState } from "react";
import TodoContainer from "./TodoContainer";

function AddTaskContainer({ task ,writeTodo,addTodo}) {
  return (
    <div className="input-container">
      <input value={task} type="text" placeholder="Enter the Task" onChange={writeTodo}></input>
      <button onClick={addTodo}>+</button>
    </div>
  );
}

export default AddTaskContainer;
