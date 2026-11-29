import { useState } from "react";
import { countWords, MAX_WORDS } from "../utils/validators";

function SprintForm({ onSave, onClose }) {
  const [name, setName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === "") {
      setError("Sprint name is required");
      return;
    }
    if (countWords(name) > MAX_WORDS) {
      setError("Sprint name can have at most " + MAX_WORDS + " words");
      return;
    }
    if (startDate === "" || endDate === "") {
      setError("Please choose both start and end dates");
      return;
    }
    if (endDate < startDate) {
      setError("End date cannot be before start date");
      return;
    }
    onSave({ name: name.trim(), startDate: startDate, endDate: endDate });
  }

  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Create Sprint</h3>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Sprint Name</label>
            <input
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              placeholder="Sprint 1"
            />
            <div className="field-meta">
              <span></span>
              <span className={countWords(name) > MAX_WORDS ? "counter over" : "counter"}>
                {countWords(name)}/{MAX_WORDS} words
              </span>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Start Date</label>
              <input type="date" value={startDate} onChange={(e) => { setStartDate(e.target.value); setError(""); }} />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input type="date" value={endDate} onChange={(e) => { setEndDate(e.target.value); setError(""); }} />
            </div>
          </div>
          {error && <p className="error-text">{error}</p>}
          <div className="form-buttons">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">Start Sprint</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SprintForm;
