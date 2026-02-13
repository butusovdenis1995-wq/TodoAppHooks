import React from "react";

export default function NewTaskForm({ addTask }) {
  function handlerAddTask(e) {
    const { value } = e.target;
    if (value.trim() && e.key === "Enter") {
      addTask(value);
      e.target.value = "";
    }
  }

  return (
    <header className="header">
      <h1>todos</h1>
      <input
        className="new-todo"
        placeholder="What needs to be done?"
        type="text"
        onKeyDown={handlerAddTask}
      />
    </header>
  );
}
