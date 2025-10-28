
export const Kitchen = () => {
    let r=70; 
    let l=10;
       return (
        <div className=" w-full p-[20px] text-center m-[10px] rounded-[20px] border-dotted border-4 border-gray-300 shadow-lg">
            <h1 className="text-2xl font-serif ">This is Kitchen</h1>
            <p> Cook and Eat <br /> But keep it clean!</p>
            <div className="w-[600px] h-[200px] bg-red-600 grid grid-cols-5 gap-1">

                <div className="w-[200px] h-[150px] bg-yellow-600 col-span-2">
                    {Array.from({ length: l }).map((_, x) => (
                        <div key={x} className="w-[20px] h-[20px] bg-black m-[5px]">
                        {x}

                        </div>
                    ))}
                </div>

                <div className="w-[200px] h-[150px] bg-blue-600 col-span-3 overflow-auto sticky top-[5px]">
                    <div className="bg-green-500 h-[30px] w-full sticky top-[10px]">
                    </div>

                        {Array.from({ length: r }).map((_, x) => (
                        <div key={x} className="w-[20px] h-[20px] bg-white m-[5px]">
                            {x} 
                            
                        </div>
                    ))}

                </div>

            </div>

        </div>
    )
}