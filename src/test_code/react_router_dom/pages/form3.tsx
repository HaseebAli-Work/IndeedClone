import { z } from 'zod'
const SignUpSchema = z.object({
  email: z.email('invalid email address'),
  password: z.string()
  .min(8, 'Password must be minimum 8 characters')
  .max(30, 'Password must be less then 31 characters')

})
type SignUpSchemaType = z.infer<typeof SignUpSchema>;


import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';


export const Form3: React.FC = () => {
  // const methods = useForm<UserForm>({
  //   resolver: zodResolver(userSchema),
  //   defaultValues: {
  //     address: { district: "", city: "", street: "" },
  //     age: 0,
  //     designation: undefined,
  //     email: '',
  //     firstName: '',
  //     lastName: '',
  //     password: '',
  //   },
  // });

  const methods = useForm<SignUpSchemaType>({
    resolver: zodResolver(SignUpSchema),
    defaultValues:{
      email:undefined,
      password:undefined
    }
  });


  const onSubmit: SubmitHandler<SignUpSchemaType> = (data) => {
    console.log(data);
  };

//const {register, formState:{errors}}=useFormContext();  // no need in same file
//const error=errors[props.name]?.message as string|undefined; // your choice make easy to access error!

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="flex flex-col flex-wrap gap-2 justify-start justify-items-center items-center">
        <div className="gap-[20px]">
          <div className="flex flex-col border-0 rounded-2xl shadow-2xl p-[20px] gap-2 bg-cyan-500">
            <input placeholder='email@abc.com'  {...methods.register('email')} />
            {methods.formState.errors['email'] && <p>{methods.formState.errors.email.message}</p>}
            <input type="password" placeholder='password'  {...methods.register('password')}/>
            {methods.formState.errors['password'] && <p>{methods.formState.errors.password.message}</p>}

          </div>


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