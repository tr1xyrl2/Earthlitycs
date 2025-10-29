import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface EmissionsBarChartProps {
  baselineTotal: number;
  optimizedTotal: number;
  title?: string;
}

export default function EmissionsBarChart({
  baselineTotal,
  optimizedTotal,
  title = "Total Emissions (tons CO₂e) - Baseline vs Optimized",
}: EmissionsBarChartProps) {
  const data = [
    {
      name: "Baseline",
      emissions: baselineTotal,
    },
    {
      name: "Optimized",
      emissions: optimizedTotal,
    },
  ];

  const hasData = baselineTotal > 0 || optimizedTotal > 0;

  return (
    <Card data-testid="card-bar-chart">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {hasData ? (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--foreground))" />
              <YAxis stroke="hsl(var(--foreground))" />
              <Tooltip
                formatter={(value: number) => `${value.toFixed(2)} tons CO₂e`}
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--popover-border))",
                  borderRadius: "6px",
                }}
              />
              <Legend />
              <Bar dataKey="emissions" fill="hsl(var(--chart-1))" name="Emissions (tons CO₂e)" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-[350px] text-muted-foreground">
            <p className="text-base">Enter data and click Calculate to see comparison</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
