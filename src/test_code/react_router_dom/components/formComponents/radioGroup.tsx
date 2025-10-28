// components/RadioGroup.tsx
import React from "react";
import { useFormContext, type RegisterOptions } from "react-hook-form";
import type { Gender } from "../../pages/formsPractice";

interface RadioOption {
  value: Gender;
  label: Gender;
}

interface RadioGroupProps {
  name: string;
  label: string;
  options: RadioOption[];
  rules?: RegisterOptions;
}

const RadioGroup: React.FC<RadioGroupProps> = (props) => {
  const {
    register,
    formState: { errors }
  } = useFormContext();

  const error = errors[props.name]?.message as string | undefined;

  return (
    <div className="flex my-[20px]">
      <p className="font-semibold mb-1">{props.label} : </p>
      <div className="flex space-x-4">
        {props.options.map((opt) => (
          <label key={opt.value} className="flex items-center space-x-1 mx-[10px]">
            <input
              type="radio"
              value={opt.value}
              {...register(props.name, props.rules)}
              className="accent-blue-500"
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
};

export default RadioGroup;
