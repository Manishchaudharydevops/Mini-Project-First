import { startDrag } from "../utils/dragDrop";
import { todayString, daysBetween } from "../utils/dateHelpers";

const statusOptions = [
  { key: "backlog", label: "Backlog" },
  { key: "todo", label: "To Do" },
  { key: "inprogress", label: "In Progress" },
  { key: "review", label: "Review" },
  { key: "done", label: "Done" },
];

function TaskCard({ task, onEdit, onDelete, onMove }) {
  const today = todayString();
  const notDone = task.status !== "done";
  const isOverdue = notDone && task.dueDate && task.dueDate < today;
  const daysLeft = task.dueDate ? daysBetween(today, task.dueDate) : null;
  const isDueSoon = notDone && daysLeft !== null && daysLeft >= 0 && daysLeft <= 2;

  return (
    <div className="task-card" draggable="true" onDragStart={(e) => startDrag(e, task.id)}>
      <div className="task-top">
        <span className={"priority priority-" + task.priority.toLowerCase()}>{task.priority}</span>
        <span className="points-badge">{task.storyPoints} pts</span>
      </div>
      <h4 className="task-title">{task.title}</h4>
      {task.description && <p className="task-desc">{task.description}</p>}
      <div className="task-info">
        {task.assignee && <span className="assignee-text">Assignee: {task.assignee}</span>}
        {task.dueDate && (
          <span className={isOverdue ? "due overdue" : isDueSoon ? "due soon" : "due"}>
            Due: {task.dueDate}
            {isOverdue && " (overdue)"}
            {isDueSoon && " (soon)"}
          </span>
        )}
      </div>
      <select
        className="move-select"
        value={task.status}
        onChange={(e) => onMove(task.id, e.target.value)}
        aria-label="Move task to"
      >
        {statusOptions.map((s) => (
          <option key={s.key} value={s.key}>Move to: {s.label}</option>
        ))}
      </select>
      <div className="task-buttons">
        <button className="btn-link" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn-link red" onClick={() => onDelete(task)}>Delete</button>
      </div>
    </div>
  );
}

export default TaskCard;
