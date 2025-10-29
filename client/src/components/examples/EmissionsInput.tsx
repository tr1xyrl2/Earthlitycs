import { useState } from "react";
import EmissionsInput from "../EmissionsInput";
import { Car } from "lucide-react";

export default function EmissionsInputExample() {
  const [value, setValue] = useState(250000);
  
  return (
    <EmissionsInput
      label="Cars - distance (km / year)"
      value={value}
      onChange={setValue}
      unit="km / year"
      icon={<Car className="w-4 h-4" />}
      testId="input-cars-distance"
    />
  );
}
