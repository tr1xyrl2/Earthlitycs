import MetricCard from "../MetricCard";

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gradient-to-br from-background via-background to-primary/5">
      <MetricCard
        label="Baseline Total"
        value={4295.2}
        unit="tons CO₂e"
        testId="metric-baseline"
      />
      <MetricCard
        label="Optimized Total"
        value={2842.2}
        unit="tons CO₂e"
        comparison={{ value: 2842.2, percentChange: -33.8 }}
        testId="metric-optimized"
      />
    </div>
  );
}
