import { JobsList } from "../modules/jobsList"
import { SearchBox } from "../modules/searchBox"
import { SearchCatagoriesFilters } from "../modules/searchCatagoriesFilters"
import questionMarkIcon from "../assets/icons/question.png";
import { JobDetailForm } from "../components/jobDetailForm";
import { JobsStore } from "../store/jobStore/allJobsDataStore";
import { useState } from "react";
import backArrowIcon from "../assets/icons/backArrow.png";


export const Home = () => {
    const [show, setShow] = useState(true)


    const JobsStoreData = JobsStore();

    return (
        <div className="m-20px justify-self-center w-full justify-items-center">
            <div className=" my-[20px]  w-full justify-items-center">
                <SearchBox />
            </div>
            <div className="">
                <SearchCatagoriesFilters />
            </div>

            <div className="my-[20px] inline-flex w-full border-[1px] border-dotted border-gray-300 opacity-50 "></div>

            <div className="grid grid-cols-9 gap-[10px] mx-[50px] w-full p-[20px]">
                <div className={`col-span-9 md:col-span-4 lg:col-start-2 lg:col-span-3 w-full ${show ? "block" : "hidden"} md:!block`}>
                    <span className="text-blue-600 font-bold ">Post your resume </span>
                    <span className=" font-bold">and find your next job on indeed!</span>
                    <div className="my-[10px] inline-flex w-full border-[1px] border-dotted border-gray-300 opacity-50 "></div>
                    <p>Latest job in islamabad</p>
                    <div className="py-[10px] flex justify-between">
                        <div>
                            <span className="text-black]">Sort by: <strong>relevance</strong> - </span><span className="text-blue-700">date</span>
                        </div>
                        <div className="flex gap-[10px] pb-[10px]">
                            <p>200+ jobs</p> <img className="w-[20px] h-[20px]" src={questionMarkIcon} alt="icon image" />
                        </div>
                    </div>
                    <div onClick={() => { setShow(false) }}>
                        <JobsList />
                    </div>

                </div>

                <div className={`col-span-9 ${show ? "hidden" : "block"} md:!block md:col-span-5 lg:col-span-4 mb-[20px]`}>
                    <div className="block md:hidden"
                        onClick={() => { setShow(true) }} >
                        <img className="w-[30px] h-[27px]  rounded-[5px] hover:bg-blue-300" src={backArrowIcon} alt="backArrowIcon image" />
                    </div>
                    <JobDetailForm />
                </div>
            </div>
        </div>
    )
}