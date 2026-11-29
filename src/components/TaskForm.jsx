import { useState } from "react";
import { countWords, MAX_WORDS, MAX_DESCRIPTION_WORDS } from "../utils/validators";

function validate(form) {
  const errors = {};
  if (form.title.trim() === "") {
    errors.title = "Task title is required";
  } else if (countWords(form.title) > MAX_WORDS) {
    errors.title = "Title can have at most " + MAX_WORDS + " words";
  }
  if (countWords(form.assignee) > MAX_WORDS) {
    errors.assignee = "Assignee can have at most " + MAX_WORDS + " words";
  }
  if (countWords(form.description) > MAX_DESCRIPTION_WORDS) {
    errors.description = "Description can have at most " + MAX_DESCRIPTION_WORDS + " words";
  }
  const points = Number(form.storyPoints);
  if (form.storyPoints === "" || !Number.isInteger(points) || points < 0 || points > 100) {
    errors.storyPoints = "Enter a whole number from 0 to 100";
  }
  return errors;
}

function TaskForm({ task, onSave, onClose }) {
  const [form, setForm] = useState({
    title: task ? task.title : "",
    description: task ? task.description : "",
    priority: task ? task.priority : "Medium",
    assignee: task ? task.assignee : "",
    storyPoints: task ? task.storyPoints : 1,
    dueDate: task ? task.dueDate : "",
    status: task ? task.status : "backlog",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const updated = { ...form, [e.target.name]: e.target.value };
    setForm(updated);
    if (submitted) {
      setErrors(validate(updated));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const foundErrors = validate(form);
    setErrors(foundErrors);
    setSubmitted(true);
    if (Object.keys(foundErrors).length > 0) {
      return;
    }
    onSave({
      ...form,
      title: form.title.trim(),
      assignee: form.assignee.trim(),
      description: form.description.trim(),
      storyPoints: Number(form.storyPoints),
    });
  }

  const titleWords = countWords(form.title);
  const assigneeWords = countWords(form.assignee);

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{task ? "Edit Task" : "Add New Task"}</h3>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Task Title</label>
            <input name="title" value={form.title} onChange={handleChange} placeholder="What needs to be done?" />
            <div className="field-meta">
              {errors.title ? <span className="error-text">{errors.title}</span> : <span></span>}
              <span className={titleWords > MAX_WORDS ? "counter over" : "counter"}>
                {titleWords}/{MAX_WORDS} words
              </span>
            </div>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" rows="3" value={form.description} onChange={handleChange} />
            {errors.description && <span className="error-text">{errors.description}</span>}
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Priority</label>
              <select name="priority" value={form.priority} onChange={handleChange}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div className="form-group">
              <label>Story Points</label>
              <input type="number" min="0" max="100" name="storyPoints" value={form.storyPoints} onChange={handleChange} />
              {errors.storyPoints && <span className="error-text">{errors.storyPoints}</span>}
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Assignee</label>
              <input name="assignee" value={form.assignee} onChange={handleChange} placeholder="Who will do it?" />
              <div className="field-meta">
                {errors.assignee ? <span className="error-text">{errors.assignee}</span> : <span></span>}
                <span className={assigneeWords > MAX_WORDS ? "counter over" : "counter"}>
                  {assigneeWords}/{MAX_WORDS} words
                </span>
              </div>
            </div>
            <div className="form-group">
              <label>Due Date</label>
              <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="backlog">Backlog</option>
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="review">Review</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div className="form-buttons">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Task</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;
