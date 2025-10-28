import { FormProvider, useForm } from "react-hook-form"
import { userFormSchema, type UserFormValuesType } from "../schema/userFormSchema"
import { zodResolver } from "@hookform/resolvers/zod"
import { TextFormField } from "./textFormField"
import { SelectField } from "./selectField"
import { RadioField } from "./radioGroup"

export const UserForm = () => {

    const methods = useForm<UserFormValuesType>({
        resolver: zodResolver(userFormSchema),
        defaultValues: {
            name: undefined,
            email: undefined,
            phone: undefined,
            password: undefined,
            gender:undefined,
        }
    })

    const submitForm = (data: UserFormValuesType) => {
        console.log('clicking....')
        console.log(data)
    }

    console.log(methods.watch())

    return (
        <div>
            <FormProvider {...methods}>
                <form
                    onSubmit={methods.handleSubmit(submitForm)}
                    className=" w-fit mt-[30px] p-[20px] rounded-2xl shadow shadow-gray-400 ">

                    <TextFormField name="name" label="User Name" placeHolder="Enter Name" type="text" />
                    <TextFormField name="email" label="Email" placeHolder="Enter Email" type="email" />
                    <TextFormField name="phone" label="Phone Number" placeHolder="Enter Phone Number" type="text" />
                    <TextFormField name="password" label="Password" placeHolder="Enter Password" type="password" />
                    <SelectField name="gender"  label="Select" options={[{label: "male",value:"male"}, {label: "female",value:"female"}, {label: "other",value:"other"}]}/>
                    <RadioField mainLabel="Status" name="status" options={[{value:"active"},{value:"offline"}]}/>

                    <button
                        type="submit"
                        className="border flex justify-self-center">
                        Submit
                    </button>
                </form>
            </FormProvider>
        </div>
    )
}