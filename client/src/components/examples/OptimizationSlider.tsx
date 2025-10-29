import { useState } from "react";
import OptimizationSlider from "../OptimizationSlider";

export default function OptimizationSliderExample() {
  const [value, setValue] = useState(30);
  
  return (
    <OptimizationSlider
      label="EV Share for Cars (%)"
      value={value}
      onChange={setValue}
      min={0}
      max={100}
      step={1}
      unit="%"
      testId="slider-ev-share"
    />
  );
}
