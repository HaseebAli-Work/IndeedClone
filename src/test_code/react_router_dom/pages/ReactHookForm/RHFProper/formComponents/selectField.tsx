import type React from "react";
import { Controller, useFormContext } from "react-hook-form";
import type { Gender } from "../schema/userFormSchema";



interface Option {
    label:Gender;
    value: Gender;
}

interface SelectFieldProps{
    name: string;
    label:string;
    options?: Option[];
    
}

export const SelectField: React.FC<SelectFieldProps> = (props)=>{

const { control, formState:{ errors } } = useFormContext();
const error=errors[props.name]?.message as string | undefined;

    return (
        <div className="my-[20px]">
            <label > {props.label} </label>
            <Controller 
            control={control}
            name={props.name}
            render = {({field})=>(
                
                <select 
                {...field}
                
                >
                    <option value={field.value}>{field.value?field.value:"Select..."}</option>
                    {props.options?.map((opt)=>(
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                    
                </select>
            )}
            />
            {error && <p className="text-red-500">{error}</p>}
        </div>
    )
}