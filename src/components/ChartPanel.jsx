import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function ChartPanel({ title, data, dataKey, stroke }) {
  return (
    <div className="rounded-2xl border border-mine-border bg-mine-card/80 p-4 shadow-soft backdrop-blur">
      <h3 className="mb-4 text-lg font-semibold text-mine-text">{title}</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#24334f" />
            <XAxis dataKey="time" stroke="#95a7c7" tick={{ fontSize: 12 }} />
            <YAxis stroke="#95a7c7" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#111a2e",
                border: "1px solid #1d2a43",
                borderRadius: "12px",
                color: "#eaf1ff",
              }}
            />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={stroke}
              strokeWidth={2.5}
              dot={false}
              animationDuration={300}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ChartPanel;