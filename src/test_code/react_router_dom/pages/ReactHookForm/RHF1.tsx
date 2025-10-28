import { useForm, type SubmitHandler } from "react-hook-form";
import { UserForm } from "./RHFProper/formComponents/userForm";

export const RHF1 = () => {

    interface UserForm{
        userName:string;
        email:string;
        password:string;
    }

    const { register, handleSubmit, formState: { errors } } = useForm<UserForm>({
        defaultValues:{
            password:'1234'
        }
    });

    const submitUser:SubmitHandler<UserForm>=(data)=>{
        console.log('Data submitted: ',data)

    }
    console.log('Errors : ', errors)

    return (
        <div className="h-[350px] overflow-y-auto">
            <h2 className="justify-self-center font-bold p-[20px]">RHF 1</h2>
            <form
                className="grid w-[200px] sm:w-[350px] md:w-[500px] justify-self-center gap-[20px]"
                onSubmit={handleSubmit(submitUser)}>
                <div >
                    <label >User Name</label>
                    <input {...register('userName',
                        {
                            required: true,//without any message
                        }
                    )}
                        type="text" placeholder="Enter Your Name" />
                </div>
                <div>
                    <label >Email</label>
                    <input {...register('email',
                        {
                            required: 'Email is required " please Enter your Email "', // with message
                            minLength: {
                                value: 8,
                                message: 'Email must be grater than 8 letters!'
                            },
                            maxLength: {
                                value: 50,
                                message: "Email must be less than 51 letters"
                            },
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Please enter a valid email address"
                            }
                        }
                    )}
                     placeholder="Enter Email" />
                    {errors.email && <p className="text-red-500">{errors.email?.message?.toString()}</p>}
                </div>
                <div>
                    <label >Password</label>
                    <input {...register('password')} //without any validation
                        type="password" placeholder="Enter Password" />
                </div>
                <button
                    type="submit"
                    className="grid font-bold justify-self-center w-fit sm:w-[200px] border-2 border-cyan-300 rounded-[30px]">
                    Submit
                </button>
            </form>
            <UserForm/>
        </div>
    )
}