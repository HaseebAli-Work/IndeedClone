import React from "react";
import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema, type UserForm } from "../schemas/zodSchema";
import { TextField } from "../components/formComponents/textField";
import SelectField from "../components/formComponents/selectField";

export const UserRegisterForm: React.FC = () => {
  const methods = useForm<UserForm>({
    resolver: zodResolver(userSchema)
  });

  const onSubmit: SubmitHandler<UserForm> = (data) => {
    console.log(data); // status will already be a boolean
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="flex flex-col flex-wrap gap-2 justify-start justify-items-center items-center">
        <div className="gap-[20px]">
          <div className="flex flex-col border-0 rounded-2xl shadow-2xl p-[20px] gap-2 bg-cyan-500">
            <TextField label="First name" name="firstName" />
            <TextField label="Last name" name="lastName" />
            <TextField label="Age" name="age" type="number" />
            <TextField label="Email" name="email" type="email" />
          </div>
          
          <div className="flex flex-col border-0 rounded-2xl shadow-2xl p-[20px] gap-2 bg-cyan-500">
            <h1>Address:</h1>
            <TextField label="District" name="address.district" />
            <TextField label="City" name="address.city" />
            <TextField label="Street" name="address.street" />
          </div>

          <div className="flex flex-col border-0 rounded-2xl shadow-2xl p-[20px] gap-2 bg-cyan-500">
            <SelectField
              label="Designation"
              name="designation"
              options={[
                { label: "Front-end developer", value: "Front-end developer" },
                { label: "Back-end developer", value: "Back-end developer" },
                { label: "Full-stack", value: "Full-stack" },
                { label: "Designer", value: "Designer" },
                { label: "Tester", value: "Tester" },
              ]}
            />

            
            <TextField label="Password" name="password" type="password" />
          </div>
        </div>
        
        <div>
          <button
            type="submit"
            className="bg-blue-500 text-white rounded px-4 py-2 mt-4"
          >
            Register
          </button>
        </div>
      </form>
    </FormProvider>
  );
};