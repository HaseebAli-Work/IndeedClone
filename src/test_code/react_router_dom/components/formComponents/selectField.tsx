// components/SelectField.tsx
import React from "react";
import { useFormContext,type RegisterOptions } from "react-hook-form";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  name: string;
  label: string;
  options: SelectOption[];
  rules?: RegisterOptions;
}

const SelectField: React.FC<SelectFieldProps> = (props) => {
  const {
    register,
    formState: { errors }
  } = useFormContext();

  const error = errors[props.name]?.message as string | undefined;

  return (
    <div className="flex my-[20px] justify-items-center items-center">
      <label className="font-semibold mb-1">{props.label}</label>
      <select
        {...register(props.name, props.rules)}
        className={`border p-2 rounded ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      >
        {props.options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
};

export default SelectField;
