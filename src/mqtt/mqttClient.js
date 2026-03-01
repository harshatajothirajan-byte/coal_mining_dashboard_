import mqtt from "mqtt";

const BROKER_URL = "wss://broker.hivemq.com:8884/mqtt";
const TOPIC = "mine/safety";

export function connectMineClient({ onStatusChange, onData }) {
  const client = mqtt.connect(BROKER_URL, {
    reconnectPeriod: 3000,
    connectTimeout: 10000,
    clean: true,
  });

  client.on("connect", () => {
    onStatusChange?.("connected");
    client.subscribe(TOPIC, { qos: 0 }, (error) => {
      if (error) {
        onStatusChange?.("disconnected");
      }
    });
  });

  client.on("reconnect", () => {
    onStatusChange?.("reconnecting");
  });

  client.on("close", () => {
    onStatusChange?.("disconnected");
  });

  client.on("error", () => {
    onStatusChange?.("disconnected");
  });

  client.on("message", (topic, message) => {
    if (topic !== TOPIC) return;

    try {
      const parsed = JSON.parse(message.toString());
      onData?.({
        gas: Number(parsed.gas),
        temp: Number(parsed.temp),
        hum: Number(parsed.hum),
        worker: String(parsed.worker ?? "N/A"),
        timestamp: new Date().toLocaleTimeString(),
      });
    } catch {
      // Ignore malformed payloads.
    }
  });

  return client;
}

export { BROKER_URL, TOPIC };