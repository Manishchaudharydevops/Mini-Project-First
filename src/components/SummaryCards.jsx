import MetricCard from "./MetricCard";
import Ring from "./Ring";

function SummaryCards({ stats }) {
  return (
    <div className="summary-layout">
      <div className="metric-grid">
        <MetricCard icon="layers" label="Total Tasks" value={stats.totalTasks} color="#22d3ee" />
        <MetricCard icon="check" label="Completed Tasks" value={stats.completedTasks} color="#34d399" />
        <MetricCard icon="clock" label="Remaining Tasks" value={stats.remainingTasks} color="#f59e0b" />
        <MetricCard icon="star" label="Total Story Points" value={stats.totalPoints} color="#8b5cf6" />
        <MetricCard icon="trend" label="Completed Points" value={stats.completedPoints} color="#38bdf8" />
        <MetricCard icon="flag" label="Remaining Points" value={stats.remainingPoints} color="#f87171" />
      </div>
      <div className="card ring-card">
        <h3>Completion</h3>
        <Ring value={stats.completionPercent} label="% complete" color="#22d3ee" size={150} />
      </div>
    </div>
  );
}

export default SummaryCards;
