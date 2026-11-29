import { useState } from "react";
import TaskCard from "./TaskCard";
import { allowDrop } from "../utils/dragDrop";

function Column({ column, tasks, onEdit, onDelete, onDrop, onMove }) {
  const [isOver, setIsOver] = useState(false);

  function handleDragOver(e) {
    allowDrop(e);
    if (!isOver) setIsOver(true);
  }

  function handleDragLeave(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsOver(false);
    }
  }

  function handleDrop(e) {
    setIsOver(false);
    onDrop(e, column.key);
  }

  return (
    <div
      className={"column col-" + column.key + (isOver ? " drag-over" : "")}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="column-header">
        <span className="column-title">
          <span className="column-dot"></span>
          {column.label}
        </span>
        <span className="count">{tasks.length}</span>
      </div>
      {tasks.length === 0 && <p className="empty-text">No tasks here</p>}
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} onMove={onMove} />
      ))}
    </div>
  );
}

export default Column;
