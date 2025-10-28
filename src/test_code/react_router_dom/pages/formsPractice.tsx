// import { Outlet } from "react-router-dom"
// import CustomNavLink from "../components/customNavLink"
import type React from "react";
import { useState } from "react";
import { useForm, FormProvider, type SubmitHandler, } from "react-hook-form";
import { TextField } from "../components/formComponents/textField";
import RadioGroup from "../components/formComponents/radioGroup";
import CustomBlueButton from "../../../components/customBlueButton";
import SelectField from "../components/formComponents/selectField";


export type Gender='male'|"female"|"others";

type FormFields = {
    userName: string;
    gender:Gender;
    country: string;
}

export const FormPractice: React.FC = () => {
    const [userName, setUserName] = useState<string>('')
    const [gender, setGender]= useState<Gender | undefined>(undefined)


    const methods = useForm<FormFields>({
        defaultValues: {
            userName: '',
            gender:undefined,
            country:'',
        }
    });

    const onSubmit: SubmitHandler<FormFields> = (data) => {
        setUserName(data.userName);
        setGender(data.gender);
        alert(data.country)
        console.log(data);
    }

    return (
        <div className="w-full p-[20px] text-center m-[10px] rounded-[20px] border-dotted border-4 border-gray-300 shadow-lg">
            <h1 className="text-2xl font-serif ">This is form practice room</h1>
            <p>React hook form</p>



            <div className="flex">
                <FormProvider {...methods}>
                    <form onSubmit={methods.handleSubmit(onSubmit)} >
                        <TextField label="User Name" name="userName" rules={{ required: "User Name is required" }} />
                        <RadioGroup label="Select gender" name="gender" 
                    rules={{required:"Please select a gender"}}
                        options={[
                            {label:"male", value:"male"},
                            {label:"female", value:"female"},
                            {label:"others", value:"others"}
                            ]}/>
                            <SelectField label="Country" name="country" 
                            rules={{required:"Please select a Country"}}
                            options={
                                [{label:'Pakistan',value:'pakistan'},
                                    {label:'India',value:'india'},
                                    {label:'China',value:'china'},
                                    {label:'Iran',value:'iran'},
                                    {label:'Afganistan',value:'afganistan'}

                                ]
                            }/>
                            <CustomBlueButton>
                                Submit
                            </CustomBlueButton>
                    </form>
                </FormProvider>
            </div>
            <div>
                <div className=" p-[20px] text-center m-[10px] rounded-[20px] border-0 shadow-lime-600  shadow">
                    <h1 className="text-[20px] font-serif ">Current user name: <strong>{userName}</strong></h1>
                    <h1 className="text-[20px] font-serif ">Gender: <strong>{gender}</strong></h1>

                    
                </div>
            </div>

        </div>
    )
}