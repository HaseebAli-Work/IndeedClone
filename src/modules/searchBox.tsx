import { useState } from "react";
import searchIcon from "../assets/icons/search.png";
import locationIcon from "../assets/icons/locationThin.png";
import CustomBlueButton from "../components/customBlueButton";



export const SearchBox = () => {

    const [jobSearchIsActive, setJobSearchIsActive] = useState<boolean>(false);
    const [locationSearchIsActive, setLocationSearchIsActive] = useState<boolean>(false);
    const handleJobSearchClicked = () => {
        setJobSearchIsActive(true);
        setLocationSearchIsActive(false);
    }
    const handleLocationSearchClicked = () => {

        setLocationSearchIsActive(true);
        setJobSearchIsActive(false);
    }

    return (
        <div className=" flex justify-between items-center w-full   md:max-w-[950px] md:h-[60px] md:border-[1px] md:border-gray-600 rounded-[10px] shadow-sm shadow-gray-300 flex-wrap md:flex-nowrap
        ">
            <div onClick={() => handleJobSearchClicked()}
                className={`w-full h-[60px] md:h-full flex justify-items-center items-center p-[10px] gap-[10px] ${jobSearchIsActive ? "border-3 border-blue-800 rounded-[10px]" : ''} outline-1 rounded-t-[10px] mx-[10px] md:outline-0 md:mx-0 `}>
                <img
                    className="w-[20px] h-[20px]"
                    src={searchIcon} alt="search Icon image" />
                <form action="">
                    latest
                </form>
            </div>

            <div className={`hidden md:inline-flex " h-[25px] border-[1px] border-gray-400 opacity-50  "`}></div>


            <div
                onClick={() => handleLocationSearchClicked()}
                className={` w-full h-[60px] md:h-full flex justify-items-center items-center p-[10px] gap-[10px] ${locationSearchIsActive ? "border-3 border-blue-800 rounded-[10px]" : ''} outline-1 rounded-b-[10px] mx-[10px] md:outline-0 md:mx-0`}>
                <img
                    className="inline-flex h-[20px] "
                    src={locationIcon} alt="location icon image"
                />
                <form >
                    location
                </form>
            </div>
            
                <CustomBlueButton 
                
                className="justify-center justify-items-center flex w-full md:w-[210px] md:h-[40px] md:py-[18px] h-full  m-[8px]  p-[15px] items-center !rounded-[8px]" onClick={() => { }}>
                        Find Jobs
                </CustomBlueButton>
        
        </div>
    )
}