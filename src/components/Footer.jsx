import React from "react";

export default function Footer({
  changeStatusIsDone,
  statusFilter,
  countIsDone,
  deletedCompletedTasks,
}) {
  return (
    <footer className="footer">
      <span className="todo-count">{`Task not done ${countIsDone}`}</span>
      <ul className="filters">
        <li>
          <button
            className={statusFilter === "All" ? "selected" : ""}
            onClick={changeStatusIsDone}
          >
            All
          </button>
        </li>
        <li>
          <button
            className={statusFilter === "Active" ? "selected" : ""}
            onClick={changeStatusIsDone}
          >
            Active
          </button>
        </li>
        <li>
          <button
            className={statusFilter === "Completed" ? "selected" : ""}
            onClick={changeStatusIsDone}
          >
            Completed
          </button>
        </li>
      </ul>
      <button className="clear-completed" onClick={deletedCompletedTasks}>
        Clear completed
      </button>
    </footer>
  );
}
