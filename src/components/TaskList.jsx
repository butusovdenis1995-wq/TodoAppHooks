import React from "react";
import Task from "./Task";

export default function TaskList({
  myTaskList,
  deletedTask,
  handleEditTask,
  handleIsDone,
}) {
  return (
    <section className="main">
      <ul className="todo-list">
        {myTaskList.map((task) => (
          <Task
            key={task.id}
            task={task}
            deletedTask={deletedTask}
            handleEditTask={handleEditTask}
            handleIsDone={handleIsDone}
          />
        ))}
      </ul>
    </section>
  );
}
