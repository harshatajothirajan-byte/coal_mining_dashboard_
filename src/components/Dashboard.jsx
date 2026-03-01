import { useEffect, useMemo, useState } from "react";
import SensorCard from "./SensorCard";
import ChartPanel from "./ChartPanel";
import { connectMineClient } from "../mqtt/mqttClient";

const MAX_POINTS = 20;

const initialReading = {
  gas: 0,
  temp: 0,
  hum: 0,
  worker: "N/A",
};

function Dashboard() {
  const [status, setStatus] = useState("disconnected");
  const [current, setCurrent] = useState(initialReading);
  const [history, setHistory] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const client = connectMineClient({
      onStatusChange: setStatus,
      onData: (reading) => {
        setCurrent(reading);

        setHistory((prev) => {
          const next = [...prev, { time: reading.timestamp, gas: reading.gas, temp: reading.temp }];
          return next.slice(-MAX_POINTS);
        });

        setAlerts((prev) => {
          const next = [...prev];
          if (reading.gas > 400) {
            next.unshift(`? Dangerous Gas Level Detected (${reading.gas})`);
          }
          if (reading.temp > 50) {
            next.unshift(`? High Temperature Detected (${reading.temp}°C)`);
          }
          return next.slice(0, 6);
        });
      },
    });

    return () => {
      client.end(true);
    };
  }, []);

  const isConnected = status === "connected";
  const isGasDanger = current.gas > 400;
  const isTempDanger = current.temp > 50;

  const statusChip = useMemo(() => {
    if (status === "connected") return "bg-mine-ok/20 text-mine-ok border-mine-ok/60";
    if (status === "reconnecting") return "bg-yellow-400/20 text-yellow-300 border-yellow-300/60";
    return "bg-mine-danger/20 text-mine-danger border-mine-danger/60";
  }, [status]);

  return (
    <main className="min-h-screen px-4 py-6 sm:px-8">
      <section className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Mine Safety Monitoring System</h1>
          <div className={`w-fit rounded-full border px-4 py-2 text-sm font-medium ${statusChip}`}>
            {isConnected ? "Connected" : status === "reconnecting" ? "Reconnecting" : "Disconnected"}
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SensorCard label="Gas Level" value={current.gas.toFixed(0)} unit="ppm" isDanger={isGasDanger} />
          <SensorCard label="Temperature" value={current.temp.toFixed(1)} unit="°C" isDanger={isTempDanger} />
          <SensorCard label="Humidity" value={current.hum.toFixed(0)} unit="%" />
          <SensorCard label="Worker ID" value={current.worker} />
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          <ChartPanel title="Live Gas Trend" data={history} dataKey="gas" stroke="#ff4d4f" />
          <ChartPanel title="Live Temperature Trend" data={history} dataKey="temp" stroke="#2fa8ff" />
        </section>

        <section className="mt-6 rounded-2xl border border-mine-border bg-mine-card/80 p-4 shadow-soft backdrop-blur">
          <h2 className="mb-3 text-lg font-semibold">Alert Panel</h2>
          {alerts.length === 0 ? (
            <p className="text-mine-muted">No active warnings.</p>
          ) : (
            <ul className="space-y-2">
              {alerts.map((msg, idx) => (
                <li key={`${msg}-${idx}`} className="rounded-lg border border-mine-danger/50 bg-mine-danger/10 px-3 py-2 text-mine-danger">
                  {msg}
                </li>
              ))}
            </ul>
          )}
        </section>
      </section>
    </main>
  );
}

export default Dashboard;