import { Card, CardContent } from "@/components/ui/card";
import { TrendingDown } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: number;
  unit?: string;
  comparison?: {
    value: number;
    percentChange: number;
  };
  testId?: string;
}

export default function MetricCard({ label, value, unit = "tons CO₂e", comparison, testId }: MetricCardProps) {
  const isReduction = comparison && comparison.percentChange < 0;
  
  return (
    <Card data-testid={testId} className={`shadow-lg ${isReduction ? 'border-l-4 border-l-green-500' : 'border-l-4 border-l-primary'}`}>
      <CardContent className={`p-6 ${isReduction ? 'bg-gradient-to-r from-green-500/5 to-transparent' : 'bg-gradient-to-r from-primary/5 to-transparent'}`}>
        <div className="space-y-2">
          <p className="text-sm uppercase tracking-wider font-semibold text-muted-foreground">{label}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-5xl font-bold tracking-tight gradient-text" data-testid={`${testId}-value`}>
              {value.toFixed(1)}
            </p>
            <p className="text-base font-medium text-muted-foreground">{unit}</p>
          </div>
          {comparison && isReduction && (
            <div className="flex items-center gap-2 pt-2">
              <div className="bg-green-500/10 dark:bg-green-500/20 rounded-full px-3 py-1.5 flex items-center gap-1.5">
                <TrendingDown className="w-4 h-4 text-green-600 dark:text-green-400" />
                <span className="text-sm font-bold text-green-600 dark:text-green-400">
                  {Math.abs(comparison.percentChange).toFixed(1)}% reduction
                </span>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
