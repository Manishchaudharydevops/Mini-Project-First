import { useCountUp } from "../utils/useCountUp";

function Ring({ value, label, color, size = 140 }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0));
  const offset = circumference - (safeValue / 100) * circumference;
  const shown = useCountUp(safeValue);

  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 140 140" width={size} height={size}>
        <circle cx="70" cy="70" r={radius} className="ring-track" />
        <circle
          cx="70"
          cy="70"
          r={radius}
          className="ring-value"
          stroke={color}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ filter: "drop-shadow(0 0 6px " + color + ")" }}
        />
      </svg>
      <div className="ring-center">
        <span className="ring-number">{shown}</span>
        <span className="ring-label">{label}</span>
      </div>
    </div>
  );
}

export default Ring;
