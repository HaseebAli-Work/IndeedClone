


const search = (formData: FormData) => {
    const query = formData.get('query');
    alert(`You searched for'${query}'`);
}


export const Room2 = () => {




    return (
        <div className="flex overflow-x-scroll w-full ">
            <div className=" p-[20px] text-center m-[10px] rounded-[20px] border-dotted border-4 border-gray-300 shadow-lg">
                
            <h1 className="text-2xl font-serif ">This is Room No.2</h1>
            <p> This is boys room </p>
            <h1>
                Here we will practice forms
            </h1>

            <form action={search} className="flex items-center p-[2px] bg-cyan-300 rounded-md ">
                <input name="query" className="border-2 rounded-md bg-cyan-300 w-full" />
                <button type="submit" className=" rounded-md border-cyan-300 bg-gray-500 text-cyan-300 font-semibold px-[5px] py-[2px] hover:cursor-pointer" >Search</button>
            </form>

            <div className=" p-[20px] text-center m-[10px] rounded-[20px] border-dotted border-4 border-gray-300 shadow-lg">
                <h1>
                    UseFormStatus hook
                </h1>
                <h1 className="text-2xl font-serif ">Display a pending state during form submission </h1>
                <p> status of submission : true or false</p>

                <UseFormStatusHook />


            </div>
            </div>

            {/* page 2// */}
            <div className=" p-[20px] text-center m-[10px] rounded-[20px] border-dotted border-4 border-gray-300 shadow-lg">
                
            <h1 className="text-2xl font-serif ">This is Room No.2 part-2</h1>
            <p> This is boys room </p>
            <h1>
                Here we will practice forms
            </h1>

            <form action={search} className="flex items-center p-[2px] bg-cyan-300 rounded-md ">
                <input name="query" className="border-2 rounded-md bg-cyan-300 w-full" />
                <button type="submit" className=" rounded-md border-cyan-300 bg-gray-500 text-cyan-300 font-semibold px-[5px] py-[2px] hover:cursor-pointer" >Search</button>
            </form>

            <div className=" p-[20px] text-center m-[10px] rounded-[20px] border-dotted border-4 border-gray-300 shadow-lg">
                <h1>
                    UseFormStatus hook
                </h1>
                <h1 className="text-2xl font-serif ">Display a pending state during form submission </h1>
                <p> status of submission : true or false</p>

                <UseFormStatusHook />


            </div>
            </div>

        </div>
    )
}



import { useFormStatus } from "react-dom";
const UseFormStatusHook = () => {

    const { pending } = useFormStatus();
    async function submitForm() {
    console.log("Start");

    // Wrap setTimeout in a Promise so we can use await
    await new Promise(resolve => setTimeout(resolve, 3000));

    console.log("3 seconds later...");
    console.log("This line runs after the delay");
    console.log('Hi there, form is submitted');
}

    return (
        <div>
            <form action={submitForm}>
                <button type="submit" disabled={pending}>
                    {pending ? "submiting..." : "Submit"}
                </button>
            </form>
        </div>
    )
}
