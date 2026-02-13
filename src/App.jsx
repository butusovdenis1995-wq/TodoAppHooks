import React, { useState } from "react";
import NewTaskForm from "./components/NewTaskForm";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";

export default function App() {
  const myTask = [
    { id: 1, title: "Completed task", created: new Date(), isDone: false },
    { id: 2, title: "Editing task", created: new Date(), isDone: false },
    { id: 3, title: "Active task", created: new Date(), isDone: false },
  ];
  const [tasks, setTasks] = useState(myTask);
  const [statusFilter, setStatusFilter] = useState("All");

  function addTask(value) {
    setTasks(() => [
      ...tasks,
      {
        id: Date.now(),
        title: value,
        created: new Date(),
        isDone: false,
      },
    ]);
  }

  function deletedTask(id) {
    setTasks(() => tasks.filter((task) => task.id !== id));
  }

  function handleEditTask(value, id) {
    setTasks(() =>
      tasks.map((task) => {
        if (task.id === id) {
          return { ...task, title: value };
        }
        return task;
      }),
    );
  }

  function handleIsDone(id) {
    setTasks((tasks) =>
      tasks.map((task) => {
        if (task.id === id) {
          return { ...task, isDone: !task.isDone };
        }
        return task;
      }),
    );
  }

  function changeStatusIsDone(e) {
    setStatusFilter(e.target.textContent);
  }

  function getFilterTasks() {
    const filterTasks = tasks;
    if (statusFilter === "Active") {
      return filterTasks.filter((task) => !task.isDone);
    }
    if (statusFilter === "Completed") {
      return filterTasks.filter((task) => task.isDone);
    }
    return filterTasks;
  }

  function countIsDone() {
    return tasks.filter((task) => !task.isDone).length;
  }

  function deletedCompletedTasks() {
    setTasks(tasks.filter((task) => !task.isDone));
  }

  return (
    <section className="todoapp">
      <NewTaskForm addTask={addTask} />
      <TaskList
        myTaskList={getFilterTasks()}
        deletedTask={deletedTask}
        handleEditTask={handleEditTask}
        handleIsDone={handleIsDone}
      />
      <Footer
        changeStatusIsDone={changeStatusIsDone}
        statusFilter={statusFilter}
        countIsDone={countIsDone()}
        deletedCompletedTasks={deletedCompletedTasks}
      />
    </section>
  );
}
