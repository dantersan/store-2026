"use client";

import * as React from "react";

import { cn } from "./utils";

interface SliderProps {
  className?: string;
  defaultValue?: number[];
  value?: number[];
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number[]) => void;
}

function Slider({
  className,
  defaultValue = [0, 50],
  value: controlledValue,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  ...props
}: SliderProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const value = controlledValue || internalValue;

  const handleChange = (newValue: number[]) => {
    if (!controlledValue) {
      setInternalValue(newValue);
    }
    if (onChange) {
      onChange(newValue);
    }
  };

  const handleRangeChange = (index: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = [...value];
    newValue[index] = Number(e.target.value);
    handleChange(newValue);
  };

  return (
    <div className={cn("relative flex w-full touch-none select-none items-center", className)} {...props}>
      <div className="relative h-2 w-full grow overflow-hidden rounded-full bg-gray-200">
        <div
          className="absolute h-full bg-black rounded-full"
          style={{
            left: `${((value[0] - min) / (max - min)) * 100}%`,
            width: `${((value[1] - value[0]) / (max - min)) * 100}%`,
          }}
        />
      </div>
      
      {/* Hidden range inputs for functionality */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value[0]}
        onChange={handleRangeChange(0)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        style={{ zIndex: 1 }}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value[1]}
        onChange={handleRangeChange(1)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        style={{ zIndex: 2 }}
      />
      
      {/* Visual thumbs */}
      <div
        className="absolute w-4 h-4 bg-white border-2 border-black rounded-full shadow cursor-pointer"
        style={{
          left: `calc(${((value[0] - min) / (max - min)) * 100}% - 8px)`,
          zIndex: 3,
        }}
      />
      <div
        className="absolute w-4 h-4 bg-white border-2 border-black rounded-full shadow cursor-pointer"
        style={{
          left: `calc(${((value[1] - min) / (max - min)) * 100}% - 8px)`,
          zIndex: 4,
        }}
      />
    </div>
  );
}

export { Slider };
