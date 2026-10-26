const PALETTE = ["#2f6fed", "#1f8a4c", "#d14343", "#5b7cfa", "#14805a", "#e06a6a"];

export function colorAt(index) {
  return PALETTE[index % PALETTE.length];
}

export function DonutChart({ segments, centerLabel = "total" }) {
  const drawn = segments.filter((item) => item.value > 0);
  const total = drawn.reduce((sum, item) => sum + item.value, 0);
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="donut-wrap">
      <svg viewBox="0 0 180 180" className="donut" role="img" aria-label={centerLabel}>
        <circle cx="90" cy="90" r={radius} fill="none" stroke="#e7e7e7" strokeWidth="18" />
        {total > 0
          ? drawn.map((segment) => {
              const length = (segment.value / total) * circumference;
              const ring = (
                <circle
                  key={segment.label}
                  cx="90"
                  cy="90"
                  r={radius}
                  fill="none"
                  stroke={segment.color}
                  strokeWidth="18"
                  strokeDasharray={`${length} ${circumference - length}`}
                  strokeDashoffset={-offset}
                  transform="rotate(-90 90 90)"
                />
              );
              offset += length;
              return ring;
            })
          : null}
        <text x="90" y="86" textAnchor="middle" className="donut-total">
          {total}
        </text>
        <text x="90" y="108" textAnchor="middle" className="donut-caption">
          {centerLabel}
        </text>
      </svg>
      <ul className="legend">
        {drawn.map((segment) => (
          <li key={segment.label}>
            <i style={{ background: segment.color }} />
            <span>{segment.label}</span>
            <strong>{segment.value}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ColumnChart({ series, suffix = "" }) {
  const max = Math.max(1, ...series.map((item) => item.value));
  return (
    <div className="columns" role="img">
      {series.map((item, index) => (
        <div key={item.label} className="column">
          <span className="column-value">
            {item.value}
            {suffix}
          </span>
          <div className="column-track">
            <span
              style={{
                height: `${(item.value / max) * 100}%`,
                background: item.color || colorAt(index),
              }}
            />
          </div>
          <span className="column-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export function GroupedColumns({ rows, aKey, bKey, aName, bName }) {
  const max = Math.max(1, ...rows.flatMap((row) => [row[aKey], row[bKey]]));
  return (
    <div>
      <div className="legend inline">
        <span>
          <i style={{ background: "#1f8a4c" }} />
          {aName}
        </span>
        <span>
          <i style={{ background: "#d14343" }} />
          {bName}
        </span>
      </div>
      <div className="columns grouped" role="img">
        {rows.map((row) => (
          <div key={row.label} className="column">
            <div className="column-pair">
              <span style={{ height: `${(row[aKey] / max) * 100}%` }} title={`${aName}: ${row[aKey]}`} />
              <span
                className="alt"
                style={{ height: `${(row[bKey] / max) * 100}%` }}
                title={`${bName}: ${row[bKey]}`}
              />
            </div>
            <span className="column-label">{row.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrendChart({ points, suffix = "%" }) {
  const width = 640;
  const height = 168;
  const pad = { left: 36, right: 12, top: 16, bottom: 28 };
  const values = points.map((point) => point.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const coords = points.map((point, index) => {
    const x = pad.left + (points.length === 1 ? innerW / 2 : (index / (points.length - 1)) * innerW);
    const y = pad.top + (1 - (point.value - min) / span) * innerH;
    return { ...point, x, y };
  });
  const line = coords.map((point) => `${point.x},${point.y}`).join(" ");
  const area = `${coords[0].x},${pad.top + innerH} ${line} ${coords[coords.length - 1].x},${pad.top + innerH}`;
  const ticks = [0, 0.5, 1].map((step) => ({
    y: pad.top + step * innerH,
    value: Math.round(max - step * span),
  }));

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="trend" role="img" aria-label="Trend">
      {ticks.map((tick) => (
        <g key={tick.value}>
          <line x1={pad.left} x2={width - pad.right} y1={tick.y} y2={tick.y} className="grid-line" />
          <text x={pad.left - 8} y={tick.y + 4} textAnchor="end" className="axis">
            {tick.value}
          </text>
        </g>
      ))}
      <polygon points={area} className="trend-area" />
      <polyline points={line} className="trend-line" />
      {coords.map((point) => (
        <g key={point.label}>
          <circle cx={point.x} cy={point.y} r="4.5" className="trend-dot" />
          <text x={point.x} y={height - 8} textAnchor="middle" className="axis">
            {point.label}
          </text>
          <title>
            {point.label}: {point.value}
            {suffix}
          </title>
        </g>
      ))}
    </svg>
  );
}

export function HorizontalBars({ rows }) {
  const max = Math.max(1, ...rows.map((row) => row.value));
  return (
    <ul className="bars">
      {rows.map((row, index) => (
        <li key={row.label}>
          <div className="bar-label">
            <span>{row.label}</span>
            <strong>{row.value}</strong>
          </div>
          <div className="bar-track">
            <span
              style={{
                width: `${(row.value / max) * 100}%`,
                background: row.color || colorAt(index),
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function FunnelChart({ steps }) {
  const max = Math.max(1, ...steps.map((step) => step.value));
  return (
    <ol className="funnel">
      {steps.map((step, index) => (
        <li key={step.label}>
          <span>{step.label}</span>
          <div className="funnel-track">
            <i style={{ width: `${Math.max(8, (step.value / max) * 100)}%`, background: colorAt(index) }} />
          </div>
          <strong>{step.value}</strong>
        </li>
      ))}
    </ol>
  );
}
