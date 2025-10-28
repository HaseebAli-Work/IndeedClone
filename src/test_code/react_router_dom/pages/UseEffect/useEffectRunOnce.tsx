import { useEffect, useState } from "react"


export const UseEffectRunOnce = () => {
    let updated = false;
    const [count, setCount] = useState(0);
    let val = 1;

    useEffect(() => {
        if (updated == false) {
            console.log('Component mounted - runs = ' + val);
        }
        val=val+1;

        setCount(count + 1)

        // Cleanup function runs on unmount
        return()=>{
         updated=true;   
            // console.log('this is cleanup function')
        }
    }, []);
    return (
        <div>
            {count}
        </div>
    )
}