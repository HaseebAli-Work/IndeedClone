// components/SelectField.tsx
import React from "react";
import { useFormContext, type RegisterOptions } from "react-hook-form";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  name: string;
  label: string;
  options: SelectOption[];
}

const SelectField: React.FC<SelectFieldProps> = (props) => {
  const {
    register,
    formState: { errors }
  } = useFormContext();

  const error = errors[props.name]?.message as string | undefined;

  return (
    <div className="flex flex-col my-[20px]">
      <label className="font-semibold mb-2">{props.label}</label>
      <select
        {...register(props.name, {
          required: `${props.label} is required`
        })}
        className={`border p-2 rounded ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      >
        <option value="">Select an option</option>
        {props.options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
    </div>
  );
};

export default SelectField;