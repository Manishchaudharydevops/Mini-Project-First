import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

function VelocityChart({ sprints, currentPoints }) {
  const pastSprints = sprints.filter((s) => s.status === "completed");
  const activeSprint = sprints.find((s) => s.status === "active");

  const data = pastSprints.map((s) => ({ name: s.name, velocity: s.velocity, current: false }));
  if (activeSprint) {
    data.push({ name: activeSprint.name + " (current)", velocity: currentPoints, current: true });
  }

  let comparison = "No previous sprint to compare with.";
  if (pastSprints.length > 0) {
    const previous = pastSprints[pastSprints.length - 1];
    const difference = currentPoints - previous.velocity;
    comparison = "Previous sprint velocity: " + previous.velocity + " points. ";
    if (difference > 0) {
      comparison += "Current sprint is ahead by " + difference + " points.";
    } else if (difference < 0) {
      comparison += "Current sprint is behind by " + Math.abs(difference) + " points.";
    } else {
      comparison += "Current sprint is equal.";
    }
  }

  return (
    <div className="card">
      <h3>Velocity</h3>
      <p className="velocity-text">Current velocity: <strong>{currentPoints} points</strong></p>
      <p className="velocity-text">{comparison}</p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#243049" />
          <XAxis dataKey="name" tick={{ fill: "#8a97b8", fontSize: 12 }} stroke="#243049" />
          <YAxis tick={{ fill: "#8a97b8", fontSize: 12 }} stroke="#243049" />
          <Tooltip
            contentStyle={{ background: "#0f1629", border: "1px solid #243049", borderRadius: 8, color: "#e6ecff" }}
            cursor={{ fill: "rgba(139,92,246,0.08)" }}
          />
          <Bar dataKey="velocity" name="Story Points" radius={[6, 6, 0, 0]}>
            {data.map((d, index) => (
              <Cell key={index} fill={d.current ? "#22d3ee" : "#8b5cf6"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default VelocityChart;
