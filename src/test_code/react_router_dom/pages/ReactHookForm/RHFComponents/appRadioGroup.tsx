import React from "react";
import { Controller, useFormContext } from "react-hook-form";

interface RadioOption {
  label: string;
  value: string | number;
}

interface AppRadioGroupProps {
  name: string;
  label: string;
  options: RadioOption[];
}

export const AppRadioGroup: React.FC<AppRadioGroupProps> = ({
  name,
  label,
  options,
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
          <div className="flex gap-4">
            {options.map((opt) => (
              <label key={opt.value} className="flex items-center gap-1">
                <input
                  type="radio"
                  value={opt.value}
                  checked={field.value === opt.value}
                  onChange={() => field.onChange(opt.value)}
                />
                {opt.label}
              </label>
            ))}
          </div>
        )}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};
