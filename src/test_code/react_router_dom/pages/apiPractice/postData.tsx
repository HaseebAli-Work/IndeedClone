import { useEffect, useState } from "react";
import { createData, fetchData, type Data } from "./api";
import { apiUserSchema, type ApiUserForm } from "./userSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, type SubmitHandler } from "react-hook-form";
import { TextField } from "../../components/formComponents/textField";
import SelectField from "../../components/formComponents/selectField";
import { useForm } from "react-hook-form";


export const PostData = () => {

    const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const methods = useForm<ApiUserForm>({
        resolver: zodResolver(apiUserSchema),
        defaultValues: {
            userName: '',
            email: '',
            role: 'User'
        }
    });

    // const onSubmit: SubmitHandler<ApiUserForm> = (data) => {
    //     console.log(' data submitted');
    //     console.log(data);

    // };
    const onSubmit: SubmitHandler<ApiUserForm> = async (data) => {
    setSuccessMessage(null); // Reset previous messages
    setErrorMessage(null);

    try {
      const createdData = await createData(data); // POST data to the API
      setSuccessMessage(`User "${createdData.userName}" created successfully!`); // Show success
      console.log(createdData); // Optionally log the response (new user)
      methods.reset(); // Optionally reset the form after submission
    } catch (error) {
      setErrorMessage('Failed to create user. Please try again later.'); // Handle error
    }
  };



    return (
        <div className="w-full p-[20px] text-center m-[10px] rounded-[20px] border-dotted border-4 border-gray-300 shadow-lg">
            <h1 className="text-2xl font-serif ">This is Api practice room</h1>
            <p>Post request for adding user </p>

            <div className=" p-[20px] rounded-2xl border-1 border-gray-300  shadow">
                <h1 className="mb-[10px] bg-black rounded-2xl  text-cyan-300 w-fit p-[10px] justify-self-center font-bold">Adding Useer</h1>
                <FormProvider {...methods}>
                    <form onSubmit={methods.handleSubmit(onSubmit)} className="flex flex-col flex-wrap gap-2 justify-start justify-items-center items-center">

                        <div className="flex flex-col border-0 rounded-2xl shadow-2xl p-[20px] gap-2 bg-cyan-500">
                            <TextField label="User Name" name="userName" />
                            <TextField label="Email" name="email" type="email" />
                            <SelectField
                                label="Role"
                                name="role"
                                options={[
                                    { label: "Admin", value: "Admin" },
                                    { label: "User", value: "User" },
                                    { label: "Moderator", value: "Moderator" },
                                ]}
                            />
                        </div>


                        <div>
                            <button
                                type="submit"
                                className="bg-blue-500 text-white rounded px-4 py-2 mt-4 hover:bg-blue-900"
                            >
                                Add
                            </button>
                        </div>
                    </form>
                </FormProvider>
            </div>

        </div>
    )
}





