import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { RHF3 } from "../RHF3/RHF3";

export const RHF2 = () => {


    return (
        <div className="h-[350px] overflow-y-auto">
            <h2 className="justify-self-center font-bold p-[20px]">RHF 2</h2>

            <RHF3
                onCancel={ () => {
                    
                }}
                onSave={(d: any) => {
                    console.log(d)
                }}

            />

        </div>
    )
}