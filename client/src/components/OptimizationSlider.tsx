import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

interface OptimizationSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  testId?: string;
}

export default function OptimizationSlider({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = "%",
  testId,
}: OptimizationSliderProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">{label}</Label>
        <span className="text-sm font-semibold text-primary" data-testid={`${testId}-value`}>
          {value}{unit}
        </span>
      </div>
      <Slider
        data-testid={testId}
        value={[value]}
        onValueChange={(vals) => onChange(vals[0])}
        min={min}
        max={max}
        step={step}
        className="w-full"
      />
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{min}{unit}</span>
        <span>{max}{unit}</span>
      </div>
    </div>
  );
}
