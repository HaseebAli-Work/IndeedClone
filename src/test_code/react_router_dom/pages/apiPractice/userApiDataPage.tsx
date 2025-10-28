import { useEffect, useState } from "react";
import { fetchData, type Data } from "./api";

export const UserApiDataPage = () => {

    const [data, setData] = useState<Data[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch data when the component mounts
    useEffect(() => {
        const getData = async () => {
            try {
                const result = await fetchData();
                setData(result);
            } catch (err) {
                setError('Failed to load data');
            } finally {
                setLoading(false);
            }
        };

        getData();
    }, []); // Empty dependency array means this runs only once after the first render

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;
    return (
        <div className="w-full p-[20px] text-center m-[10px] rounded-[20px] border-dotted border-4 border-gray-300 shadow-lg">
            <h1 className="text-2xl font-serif ">This is Api practice room</h1>
            <p>Axios REST https Api </p>

            <div className=" p-[20px] rounded-2xl border-1 border-gray-300  shadow">
                <h1 className="mb-[10px] bg-black rounded-2xl  text-cyan-300 w-fit p-[10px] justify-self-center font-bold">Users Data List</h1>
                <ul className="h-[200px] overflow-auto">
                    {data.map((item) => (
                        <div key={item.id} className=" grid border shadow-lg shadow-cyan-500 gap-[10px] ">
                            <h1>  </h1>
                            <li>{item.name}</li> 
                            <li>{item.email}</li>
                            <li>{item.role}</li>
                        </div>
                        
                    ))}
                </ul>
            </div>

        </div>
    )
} 