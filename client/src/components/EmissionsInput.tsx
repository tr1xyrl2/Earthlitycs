import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface EmissionsInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit: string;
  icon?: React.ReactNode;
  testId?: string;
}

export default function EmissionsInput({
  label,
  value,
  onChange,
  unit,
  icon,
  testId,
}: EmissionsInputProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={testId} className="text-sm font-medium flex items-center gap-2">
        {icon && <span className="text-muted-foreground">{icon}</span>}
        {label}
      </Label>
      <div className="relative">
        <Input
          id={testId}
          data-testid={testId}
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="pr-16"
          min="0"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground pointer-events-none">
          {unit}
        </span>
      </div>
    </div>
  );
}
