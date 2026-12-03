/** Progress bar. tone: auto picks green / amber / red from value÷max (for budgets use over=true). */
export function Bar({ value, max, over = false }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const tone = over
    ? value > max
      ? "bad"
      : value / max >= 0.8
        ? "warn"
        : "ok"
    : "ok";
  return (
    <div className="bar">
      <i className={tone} style={{ width: pct + "%" }} />
    </div>
  );
}

/** Tiny line chart for a numeric series (oldest → newest). */
export function Spark({ values, height = 70, width = 300 }) {
  const v = values.filter((x) => Number.isFinite(x));
  if (v.length < 2)
    return (
      <p className="muted">Add at least two measurements to see the trend.</p>
    );
  const min = Math.min(...v),
    max = Math.max(...v),
    span = max - min || 1;
  const pts = v
    .map(
      (y, i) =>
        `${(i / (v.length - 1)) * (width - 10) + 5},${height - 8 - ((y - min) / span) * (height - 16)}`,
    )
    .join(" ");
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="spark"
      role="img"
      aria-label="trend"
    >
      <polyline
        points={pts}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2"
      />
      <text x="5" y="10" fontSize="10" fill="var(--text-soft)">
        {max}
      </text>
      <text x="5" y={height - 1} fontSize="10" fill="var(--text-soft)">
        {min}
      </text>
    </svg>
  );
}
