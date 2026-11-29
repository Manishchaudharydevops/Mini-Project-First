import MetricCard from "./MetricCard";
import Ring from "./Ring";
import Icon from "./Icon";
import { calculateRisk } from "../utils/riskScore";
import { todayString, daysBetween } from "../utils/dateHelpers";
import "./dashboard.css";

const statusList = [
  { key: "backlog", label: "Backlog", color: "#94a3b8" },
  { key: "todo", label: "To Do", color: "#38bdf8" },
  { key: "inprogress", label: "In Progress", color: "#f59e0b" },
  { key: "review", label: "Review", color: "#a78bfa" },
  { key: "done", label: "Done", color: "#34d399" },
];

const priorityList = [
  { key: "High", color: "#f87171" },
  { key: "Medium", color: "#f59e0b" },
  { key: "Low", color: "#34d399" },
];

function Dashboard({ tasks, sprints, user, setPage }) {
  const today = todayString();
  const activeSprint = sprints.find((s) => s.status === "active");

  let totalPoints = 0;
  let donePoints = 0;
  let overdue = 0;
  for (const task of tasks) {
    const points = Number(task.storyPoints) || 0;
    totalPoints += points;
    if (task.status === "done") {
      donePoints += points;
    } else if (task.dueDate && task.dueDate < today) {
      overdue++;
    }
  }

  const doneCount = tasks.filter((t) => t.status === "done").length;
  const inProgressCount = tasks.filter((t) => t.status === "inprogress").length;
  const completion = totalPoints > 0 ? Math.round((donePoints / totalPoints) * 100) : 0;
  const risk = calculateRisk(tasks, activeSprint);
  const riskColor = risk.level === "High" ? "#f87171" : risk.level === "Medium" ? "#f59e0b" : "#34d399";
  const recentTasks = tasks.slice(-5).reverse();

  let sprintLeft = 0;
  let sprintNote = "No active sprint";
  if (activeSprint) {
    sprintLeft = Math.max(0, daysBetween(today, activeSprint.endDate));
    sprintNote = activeSprint.name;
  }

  const firstName = user && user.name ? user.name.split(" ")[0] : "there";

  return (
    <div>
      <div className="dash-hero">
        <div>
          <p className="dash-kicker">Dashboard</p>
          <h2>Welcome back, {firstName}</h2>
          <p className="dash-sub">Here is how your project looks today.</p>
        </div>
        <div className="dash-actions">
          <button className="btn btn-primary btn-icon" onClick={() => setPage("board")}>
            <Icon name="plus" size={16} />
            <span>Open Board</span>
          </button>
          <button className="btn btn-secondary" onClick={() => setPage("sprint")}>Manage Sprint</button>
        </div>
      </div>

      <div className="metric-grid">
        <MetricCard icon="layers" label="Total Tasks" value={tasks.length} color="#22d3ee" />
        <MetricCard icon="check" label="Completed" value={doneCount} color="#34d399" />
        <MetricCard icon="activity" label="In Progress" value={inProgressCount} color="#f59e0b" />
        <MetricCard icon="alert" label="Overdue" value={overdue} color="#f87171" />
        <MetricCard icon="star" label="Story Points" value={totalPoints} color="#8b5cf6" />
        <MetricCard icon="clock" label="Sprint Days Left" value={sprintLeft} color="#38bdf8" note={sprintNote} />
      </div>

      <div className="dash-grid">
        <div className="card dash-ring-card">
          <h3>Overall Completion</h3>
          <Ring value={completion} label="% done" color="#22d3ee" size={160} />
          <p className="dash-muted">{donePoints} of {totalPoints} story points finished</p>
        </div>

        <div className="card">
          <h3>Tasks by Status</h3>
          {statusList.map((s) => {
            const count = tasks.filter((t) => t.status === s.key).length;
            const percent = tasks.length > 0 ? (count / tasks.length) * 100 : 0;
            return (
              <div className="bar-row" key={s.key}>
                <span className="bar-label">{s.label}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: percent + "%", background: s.color }}></div>
                </div>
                <span className="bar-count">{count}</span>
              </div>
            );
          })}
          <h3 className="dash-subhead">Tasks by Priority</h3>
          {priorityList.map((p) => {
            const count = tasks.filter((t) => t.priority === p.key).length;
            const percent = tasks.length > 0 ? (count / tasks.length) * 100 : 0;
            return (
              <div className="bar-row" key={p.key}>
                <span className="bar-label">{p.key}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: percent + "%", background: p.color }}></div>
                </div>
                <span className="bar-count">{count}</span>
              </div>
            );
          })}
        </div>

        <div className="card dash-risk-card">
          <h3>Sprint Risk</h3>
          <Ring value={risk.score} label="risk score" color={riskColor} size={160} />
          <span className={"level-pill level-" + risk.level.toLowerCase()}>{risk.level} Risk</span>
          <button className="btn btn-ghost btn-small" onClick={() => setPage("risk")}>See reasons</button>
        </div>
      </div>

      <div className="card">
        <h3>Recently Added Tasks</h3>
        {recentTasks.length === 0 && (
          <p className="empty-text">No tasks yet. Open the board and add your first task, or click Load Sample Data.</p>
        )}
        {recentTasks.map((t) => (
          <div className="recent-row" key={t.id}>
            <span className="recent-title">{t.title}</span>
            <span className={"priority priority-" + t.priority.toLowerCase()}>{t.priority}</span>
            <span className="recent-status">{statusList.find((s) => s.key === t.status).label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
