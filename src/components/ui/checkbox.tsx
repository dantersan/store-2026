"use client";

import * as React from "react";
import { CheckIcon } from "lucide-react";

import { cn } from "./utils";

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

function Checkbox({
  className,
  ...props
}: CheckboxProps) {
  const [checked, setChecked] = React.useState(props.defaultChecked || false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(e.target.checked);
    if (props.onChange) {
      props.onChange(e);
    }
  };

  return (
    <div className="relative inline-flex items-center">
      <input
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        className="sr-only"
        {...props}
      />
      <div
        className={cn(
          "flex items-center justify-center w-4 h-4 border rounded border-gray-300 cursor-pointer transition-colors",
          checked 
            ? "bg-primary border-primary text-primary-foreground" 
            : "bg-input-background hover:border-gray-400",
          className,
        )}
        onClick={() => setChecked(!checked)}
      >
        {checked && (
          <CheckIcon className="w-3 h-3 text-white" />
        )}
      </div>
    </div>
  );
}

export { Checkbox };
