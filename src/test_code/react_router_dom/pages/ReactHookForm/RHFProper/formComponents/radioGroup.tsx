import React from "react";
import { useFormContext } from "react-hook-form";
import type { Gender, Status } from "../schema/userFormSchema";

interface Option {
    value: Gender|Status;
}

interface TextFormFieldProps {
    name: string;
    mainLabel: string;
    options: Option[] | undefined;
}

export const RadioField: React.FC<TextFormFieldProps> = (props) => {
    const {
        register,
        formState: { errors },
        watch,
    } = useFormContext();

    const error = errors[props.name]?.message as string | undefined;

let selectedValue=watch("status");
    
console.log('selected value',selectedValue)
    return (
        <div className="flex w-full gap-2 my-[20px]">
            <label className="mb-1 font-semibold">{props.mainLabel+':'}</label>

            {props.options?.map((opt) => (
                <div key={opt.value} className="flex gap-[10px] border-2 rounded-3xl px-[20px] items-center">
                    <input 
                
                    type="radio" 
                    value={opt.value} 
                    checked={selectedValue===opt.value}
                    {...register(props.name)}
                    />
                    <label > {opt.value} </label>
                </div>
            ))}
            {error && <p className="text-red-500"> {error}</p>}
        </div>
    );
};
