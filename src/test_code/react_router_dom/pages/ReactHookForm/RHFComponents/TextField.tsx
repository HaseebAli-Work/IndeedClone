import React from "react";
import { useFormContext } from "react-hook-form";

interface TextFieldProps {
  name: string;
  label: string;
  placeHolder?: string;
  type?: string;
}

export const TextField: React.FC<TextFieldProps> = ({
  name,
  label,
  placeHolder,
  type = "text",
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors[name]?.message as string | undefined;

  return (
    <div className="flex flex-col w-full">
      <label className="mb-1 text-sm font-semibold">{label}</label>
      <input
        {...register(name)}
        type={type}
        placeholder={placeHolder}
        className={`border rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};
