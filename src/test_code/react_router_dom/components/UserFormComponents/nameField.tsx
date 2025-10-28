import type React from "react";
import { useFormContext, useFormState, type RegisterOptions } from "react-hook-form";

interface TextFieldProps{
    name:string;
    label:string;
    
    type?:string
} 

export const TextField:React.FC<TextFieldProps>=(props,)=>{

const {register, formState:{errors}}=useFormContext();
const error=errors[props.name]?.message as string|undefined;
return(
    <div>
        <label>
            {props.label}
        </label>
        <input type={props.type}
        {...register(props.name,)}
        className={`border p-2 rounded ${error? 'border-red-500':'border-gray-300' }`}
        />
        {error && <span className="text-red-500 "> {error}</span>}

    
    </div>
)
}