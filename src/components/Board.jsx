import { useState } from "react";
import Column from "./Column";
import TaskForm from "./TaskForm";
import ConfirmModal from "./ConfirmModal";
import Icon from "./Icon";
import { getDroppedTaskId, moveTask } from "../utils/dragDrop";
import { todayString } from "../utils/dateHelpers";
import "./board.css";

const columns = [
  { key: "backlog", label: "Backlog" },
  { key: "todo", label: "To Do" },
  { key: "inprogress", label: "In Progress" },
  { key: "review", label: "Review" },
  { key: "done", label: "Done" },
];

function Board({ tasks, setTasks, notify }) {
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");

  function say(message, type) {
    if (notify) notify(message, type);
  }

  function openAddForm() {
    setEditingTask(null);
    setShowForm(true);
  }

  function openEditForm(task) {
    setEditingTask(task);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingTask(null);
  }

  function saveTask(formData) {
    let completedDate = "";
    if (formData.status === "done") {
      completedDate = todayString();
      if (editingTask && editingTask.completedDate) {
        completedDate = editingTask.completedDate;
      }
    }

    if (editingTask) {
      const updatedTasks = tasks.map((t) => {
        if (t.id === editingTask.id) {
          return { ...t, ...formData, completedDate: completedDate };
        }
        return t;
      });
      setTasks(updatedTasks);
      say("Task updated");
    } else {
      const newTask = {
        ...formData,
        id: "task" + Date.now() + Math.floor(Math.random() * 1000),
        sprintId: null,
        completedDate: completedDate,
      };
      setTasks([...tasks, newTask]);
      say("Task added");
    }
    closeForm();
  }

  function confirmDelete() {
    setTasks(tasks.filter((t) => t.id !== taskToDelete.id));
    setTaskToDelete(null);
    say("Task deleted", "info");
  }

  function handleMove(taskId, newStatus) {
    setTasks(moveTask(tasks, taskId, newStatus));
  }

  function handleDrop(e, newStatus) {
    const taskId = getDroppedTaskId(e);
    if (!taskId) return;
    handleMove(taskId, newStatus);
  }

  const query = search.trim().toLowerCase();
  const visibleTasks = tasks.filter((t) => {
    const matchesPriority = priorityFilter === "All" || t.priority === priorityFilter;
    const matchesSearch =
      query === "" ||
      t.title.toLowerCase().includes(query) ||
      (t.assignee || "").toLowerCase().includes(query);
    return matchesPriority && matchesSearch;
  });
  const filtersActive = query !== "" || priorityFilter !== "All";

  function clearFilters() {
    setSearch("");
    setPriorityFilter("All");
  }

  return (
    <div>
      <div className="page-top">
        <div>
          <h2>Agile Board</h2>
          <p className="page-sub">Drag cards between columns or use the Move menu on a card.</p>
        </div>
        <button className="btn btn-primary btn-icon" onClick={openAddForm}>
          <Icon name="plus" size={16} />
          <span>Add Task</span>
        </button>
      </div>

      <div className="toolbar">
        <div className="search-box">
          <Icon name="search" size={16} />
          <input
            placeholder="Search by title or assignee"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="filter-select">
          <option value="All">All priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <span className="toolbar-count">
          Showing {visibleTasks.length} of {tasks.length} tasks
        </span>
        {filtersActive && (
          <button className="btn btn-ghost btn-small" onClick={clearFilters}>Clear filters</button>
        )}
      </div>

      <div className="board">
        {columns.map((col) => (
          <Column
            key={col.key}
            column={col}
            tasks={visibleTasks.filter((t) => t.status === col.key)}
            onEdit={openEditForm}
            onDelete={setTaskToDelete}
            onDrop={handleDrop}
            onMove={handleMove}
          />
        ))}
      </div>

      {showForm && <TaskForm task={editingTask} onSave={saveTask} onClose={closeForm} />}
      {taskToDelete && (
        <ConfirmModal
          title="Delete this task?"
          message={'"' + taskToDelete.title + '" will be removed permanently.'}
          confirmText="Delete"
          onConfirm={confirmDelete}
          onCancel={() => setTaskToDelete(null)}
        />
      )}
    </div>
  );
}

export default Board;
