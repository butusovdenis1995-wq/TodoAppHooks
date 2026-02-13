import React, { useState } from "react";
import Data from "./Data";

export default function Task({
  task,
  deletedTask,
  handleEditTask,
  handleIsDone,
}) {
  const [taskEdit, setTaskEdit] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  function startEditTask() {
    setIsEditing(!isEditing);
    setTaskEdit(task.title);
  }

  function changeTextTask(e) {
    setTaskEdit(e.target.value);
  }

  function completedEditTask(e) {
    if (taskEdit.trim() && e.key === "Enter") {
      handleEditTask(taskEdit, task.id);
      setIsEditing(!isEditing);
      setTaskEdit("");
    }
  }
  const classNames = isEditing ? "editing" : task.isDone ? "completed" : "";
  return (
    <li className={classNames}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          onChange={() => handleIsDone(task.id)}
        />
        <label>
          <span className="description">{task.title}</span>
          <span className="created">
            <Data taskCreated={task.created} />
          </span>
        </label>
        <button className="icon icon-edit" onClick={startEditTask} />
        <button
          className="icon icon-destroy"
          onClick={() => deletedTask(task.id)}
        />
      </div>
      {isEditing && (
        <input
          type="text"
          className="edit"
          value={taskEdit}
          onChange={changeTextTask}
          onKeyDown={completedEditTask}
        />
      )}
    </li>
  );
}
