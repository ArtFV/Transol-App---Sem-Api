export interface User {
  id: string;
  name: string;
  email: string;
  company: string;
  location: string;
}

export interface Sensor {
  id: string;
  name: string;
  type: "temperature" | "humidity" | "pressure" | "wind" | "light";
  location: string;
  status: "online" | "offline";
  value: number;
  unit: string;
}

export interface TemperatureRecord {
  id: string;
  date: string;
  media: number;
  maxima: number;
  minima: number;
}

export interface Alarm {
  id: string;
  date: string;
  sensorName: string;
  time: string;
  enabled: boolean;
}

export interface ChartDataPoint {
  time: string;
  temperature: number;
  humidity: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
  type: "info" | "warning" | "success" | "error";
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fakeApi = {
  login: async (email: string, _password: string): Promise<{ user: User; token: string }> => {
    await delay(800);
    if (!email.includes("@")) {
      throw new Error("Email invalido");
    }
    return {
      user: {
        id: "usr_001",
        name: "User Admin",
        email,
        company: "Empresa XYZ",
        location: "Sao Paulo",
      },
      token: "fake-jwt-token-abc123",
    };
  },

  getSensors: async (): Promise<Sensor[]> => {
    await delay(400);
    return [
      { id: "s1", name: "Sensor 1", type: "temperature", location: "Sala A", status: "online", value: 10, unit: "C" },
      { id: "s2", name: "Sensor 2", type: "humidity", location: "Sala B", status: "online", value: 10, unit: "%" },
      { id: "s3", name: "Sensor 3", type: "pressure", location: "Sala C", status: "offline", value: 10, unit: "hPa" },
      { id: "s4", name: "Sensor 4", type: "wind", location: "Externo", status: "online", value: 10, unit: "m/s" },
      { id: "s5", name: "Sensor 5", type: "light", location: "Hall", status: "online", value: 450, unit: "lx" },
      { id: "s6", name: "Sensor 6", type: "temperature", location: "Deposito", status: "offline", value: 22, unit: "C" },
    ];
  },

  getTemperatureHistory: async (): Promise<TemperatureRecord[]> => {
    await delay(400);
    return [
      { id: "r1", date: "15/01/2024", media: 22.5, maxima: 28.3, minima: 18.1 },
      { id: "r2", date: "14/01/2024", media: 21.8, maxima: 27.5, minima: 17.9 },
      { id: "r3", date: "13/01/2024", media: 23.1, maxima: 29.2, minima: 19.3 },
      { id: "r4", date: "12/01/2024", media: 20.4, maxima: 26.1, minima: 16.8 },
      { id: "r5", date: "11/01/2024", media: 24.0, maxima: 30.5, minima: 20.1 },
    ];
  },

  getChartData: async (): Promise<ChartDataPoint[]> => {
    await delay(400);
    return [
      { time: "08:00", temperature: 20, humidity: 65 },
      { time: "09:00", temperature: 21, humidity: 68 },
      { time: "10:00", temperature: 21, humidity: 70 },
      { time: "11:00", temperature: 22, humidity: 72 },
    ];
  },

  getAlarms: async (): Promise<Alarm[]> => {
    await delay(400);
    return [
      { id: "a1", date: "2025-10-27", sensorName: "Sensor Temp 01", time: "14:30", enabled: true },
      { id: "a2", date: "2025-10-28", sensorName: "Sensor Umid 02", time: "09:15", enabled: true },
      { id: "a3", date: "2025-10-29", sensorName: "Sensor Press 03", time: "18:00", enabled: false },
      { id: "a4", date: "2025-10-30", sensorName: "Sensor Temp 01", time: "14:30", enabled: true },
    ];
  },

  getNotifications: async (): Promise<Notification[]> => {
    await delay(400);
    return [
      { id: "n1", title: "Sensor Offline", message: "Sensor 3 (Sala C) ficou offline.", read: false, timestamp: "5 min atras", type: "error" },
      { id: "n2", title: "Temperatura Alta", message: "Sensor 1 registrou 35C acima do limite.", read: false, timestamp: "15 min atras", type: "warning" },
      { id: "n3", title: "Alarme Disparado", message: "Alarme do Sensor Temp 01 ativado as 14:30.", read: false, timestamp: "1h atras", type: "warning" },
      { id: "n4", title: "Sensor Online", message: "Sensor 5 (Hall) voltou ao status online.", read: true, timestamp: "2h atras", type: "success" },
      { id: "n5", title: "Relatorio Pronto", message: "Relatorio diario de sensores disponivel.", read: true, timestamp: "3h atras", type: "info" },
    ];
  },
};
