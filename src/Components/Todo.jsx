import React from "react";

function Todo({todo,deleteTodo,index}) {
  return (
    <div className="todo">
      <p>{todo}</p>
      <div className="actions">
        <input type="checkbox"></input>
        <button onClick={()=>deleteTodo(index)}>Delete</button>
      </div>
    </div>
  );
}

export default Todo;
