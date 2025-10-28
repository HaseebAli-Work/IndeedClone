// components/formComponents/radioField.tsx
import React from "react";
import { useFormContext } from "react-hook-form";

interface RadioOption {
  value: string | boolean;
  label: string;
}

interface RadioFieldProps {
  name: string;
  label: string;
  options: RadioOption[];
}

export const RadioField: React.FC<RadioFieldProps> = (props) => {
  const {
    register,
    formState: { errors }
  } = useFormContext();

  const error = errors[props.name]?.message as string | undefined;

  return (
    <div className="flex flex-col my-[20px]">
      <label className="font-semibold mb-2">{props.label}</label>
      <div className="flex gap-4">
        {props.options.map((option) => (
          <label key={String(option.value)} className="flex items-center gap-2">
            <input
              type="radio"
              value={String(option.value)}
              {...register(props.name, {
                required: "Please choose one option",
                setValueAs: (value) => value === "true" // Convert string to boolean
              })}
              className="border p-2"
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
    </div>
  );
};