import EmissionsPieChart from "../EmissionsPieChart";

export default function EmissionsPieChartExample() {
  const mockData = [
    { category: "Cars", emissions: 32.4, color: "#0ea5e9" },
    { category: "Trucks", emissions: 162.0, color: "#22c55e" },
    { category: "Buses", emissions: 88.0, color: "#eab308" },
    { category: "Forklifts", emissions: 32.0, color: "#f97316" },
    { category: "Cargo Planes", emissions: 405.0, color: "#ef4444" },
    { category: "Office Lighting", emissions: 168.0, color: "#a855f7" },
    { category: "Heating", emissions: 500.0, color: "#ec4899" },
    { category: "Cooling (A/C)", emissions: 126.0, color: "#06b6d4" },
    { category: "Computing (IT)", emissions: 37.8, color: "#14b8a6" },
  ];
  
  return <EmissionsPieChart data={mockData} />;
}
