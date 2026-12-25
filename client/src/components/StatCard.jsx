export default function StatCard({ icon: Icon, color, value, label, sub, onClick }) {
  return (
    <div className={`card stat ${onClick ? 'clickable' : ''}`} style={{ background: `${color}14`, borderColor: `${color}40` }} onClick={onClick}>
      <Icon size={30} color={color} />
      <div className="stat-value" style={{ color }}>{value}</div>
      <div className="stat-label">{label}</div>
      <div className="stat-sub">{sub}</div>
    </div>
  );
}
