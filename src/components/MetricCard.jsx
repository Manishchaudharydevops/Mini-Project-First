import Icon from "./Icon";
import { useCountUp } from "../utils/useCountUp";

function MetricCard({ icon, label, value, suffix, color, note }) {
  const shown = useCountUp(Number(value) || 0);

  return (
    <div className="metric" style={{ "--c": color }}>
      <div className="metric-icon">
        <Icon name={icon} size={20} />
      </div>
      <div className="metric-value">
        {shown}
        {suffix && <span className="metric-suffix">{suffix}</span>}
      </div>
      <div className="metric-label">{label}</div>
      {note && <div className="metric-note">{note}</div>}
    </div>
  );
}

export default MetricCard;
