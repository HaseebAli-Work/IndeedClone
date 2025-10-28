import React, { useState } from "react";
import { useFormContext } from "react-hook-form";

interface TextFormFieldProps {
    name: string;
    label: string;
    placeHolder: string;
    type?: string;
}

export const TextFormField: React.FC<TextFormFieldProps> = ({
    name,
    label,
    placeHolder,
    type = "text",
}) => {
    const {
        register,
        setValue,
        formState: { errors },
    } = useFormContext();

    const error = errors[name]?.message as string | undefined;
    const registerOptions =
        type === "number"
            ? { valueAsNumber: true } // 👈 auto converts to number on submit
            : {};
    const [inputType, setInputType] = useState(type);

    return (
        <div className="flex flex-col w-full">
            <label className="mb-1 text-sm font-semibold">{label}</label>
            <div className="flex">
                <input
                    type={inputType}
                    placeholder={placeHolder}
                    {...register(name, registerOptions)}

                    className={`border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${error ? "border-red-500" : "border-gray-300"
                        }`}
                />
                <button
                    onClick={() => { setInputType(inputType == 'password' ? 'text' : 'password') }}
                    className={` ${type == 'password' ? 'block' : 'hidden'}`}>
                    {inputType == 'password' ? 'show' : 'hide'}
                </button>
            </div>
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>
    );
};
