import React from "react";
import { useFormContext, Controller } from "react-hook-form";

interface Option {
  label: string;
  value: string | number;
}

interface SelectFieldProps {
  name: string;
  label: string;
  options?: Option[];
  mode?: "single" | "multiple";
}

const SelectField: React.FC<SelectFieldProps> = ({
  name,
  label,
  options = [],
  mode = "single",
}) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const error = errors[name]?.message as string | undefined;

  return (
    <div className="flex flex-col w-full">
      <label className="mb-1 text-sm font-semibold">{label}</label>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <select
            {...field}
            multiple={mode === "multiple"}
            value={
              mode === "multiple"
                ? field.value || []
                : field.value ?? ""
            }
            className={`border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              error ? "border-red-500" : "border-gray-300"
            }`}
          >
            <option value={field.value}>Select...</option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        )}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};

export default SelectField;
