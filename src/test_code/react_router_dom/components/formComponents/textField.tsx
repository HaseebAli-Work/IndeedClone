import type React from "react";
import { useFormContext, type RegisterOptions } from "react-hook-form";

interface TextFieldProps{
    name:string;
    label:string;
    rules?:RegisterOptions;
    type?:string
} 

export const TextField:React.FC<TextFieldProps>=(props,)=>{

const {register, formState:{errors}}=useFormContext();
const error=errors[props.name]?.message as string|undefined;
return(
    <div className="flex gap-[10px] items-center justify-items-center ">
        <label>
            {props.label}
        </label>
        <input type={props.type}
        {...register(props.name,props.rules)}
        className={`border p-1 rounded-md shadow-md ${error? 'border-red-500 shadow-red-500':'border-gray-300 shadow-lime-500' }`}
        />
        {error && <span className="text-red-500 "> {error}</span>}

    
    </div>
)
}