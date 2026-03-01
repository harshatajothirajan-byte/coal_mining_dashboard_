function SensorCard({ label, value, unit = "", isDanger = false }) {
  return (
    <div
      className={`rounded-2xl border bg-mine-card/80 p-5 shadow-soft backdrop-blur transition-all duration-300 ${
        isDanger
          ? "border-mine-danger/70 animate-pulseGlow"
          : "border-mine-border hover:border-mine-accent/40"
      }`}
    >
      <p className="text-sm text-mine-muted">{label}</p>
      <p className={`mt-2 text-3xl font-semibold ${isDanger ? "text-mine-danger" : "text-mine-ok"}`}>
        {value}
        <span className="ml-1 text-base text-mine-muted">{unit}</span>
      </p>
    </div>
  );
}

export default SensorCard;