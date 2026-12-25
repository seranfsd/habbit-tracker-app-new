// Dependency-free SVG line chart: completed habits (indigo) and completion rate % (green)
export default function ProgressChart({ series }) {
  const W = 800, H = 300, L = 44, R = 20, T = 16, B = 34;
  const max = Math.max(100, ...series.map((s) => s.done));
  const x = (i) => L + (series.length > 1 ? (i * (W - L - R)) / (series.length - 1) : (W - L - R) / 2);
  const y = (v) => T + (1 - v / max) * (H - T - B);
  const line = (key) => series.map((s, i) => `${x(i)},${y(s[key])}`).join(' ');
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(max * f));
  const step = Math.ceil(series.length / 10);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Completion over time">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke="#e5e7eb" strokeDasharray="4 4" />
            <text x={L - 8} y={y(t) + 4} textAnchor="end" fontSize="12" fill="#6b7280">{t}</text>
          </g>
        ))}
        {series.map((s, i) => i % step === 0 && (
          <text key={i} x={x(i)} y={H - 10} textAnchor="middle" fontSize="12" fill="#6b7280">{s.label}</text>
        ))}
        <polyline points={line('done')} fill="none" stroke="#6366f1" strokeWidth="2.5" strokeLinejoin="round" />
        <polyline points={line('rate')} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" />
        {series.map((s, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(s.done)} r="3.5" fill="#fff" stroke="#6366f1" strokeWidth="2" />
            <circle cx={x(i)} cy={y(s.rate)} r="3.5" fill="#fff" stroke="#10b981" strokeWidth="2" />
          </g>
        ))}
      </svg>
      <div className="legend">
        <span style={{ color: '#6366f1' }}>● Completed Habits</span>
        <span style={{ color: '#10b981' }}>● Completion Rate %</span>
      </div>
    </div>
  );
}
