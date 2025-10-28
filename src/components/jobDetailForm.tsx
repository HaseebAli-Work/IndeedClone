

//Icons
import favoriteIcon from "../assets/icons/favorite.png";
import notInFavoriteIcon from "../assets/icons/notInFavorite.png";
import linkIcon from "../assets/icons/link.png";
import linkIconBlack from "../assets/icons/linkBlack.png";
import copyLinkIcon from "../assets/icons/copyLink.png";
import CustomBlueButton from "./customBlueButton";
import bagIcon from "../assets/icons/bag.png";
import moneyIcon from "../assets/icons/money.png";
import locationIcon from "../assets/icons/locationThin.png";
import flagIcon from "../assets/icons/flag.png";

// Stores
import { SelectedJobDetailStore } from "../store/jobStore/JobFormDataStore";


//job detail Component
export const JobDetailForm: React.FC = () => {


    const selectedJobStore = SelectedJobDetailStore();

    return (
        <div className=" gap-[10px] w-full rounded-[8px] shadow-lg border-1 border-gray-300 justify-items-start h-full  md:max-h-[calc(100vh-20px)] md:overflow-hidden md:sticky  md:top-[10px]">

            {/* // job heading */}
            <div className="bg-white  w-full rounded-t-[8px] shadow-lg border-1 border-gray-300  justify-items-start z-10 md:sticky md:top-0">
                <div className="p-[20px] ">
                    <div className="flex items-center justify-between w-full mb-[10px]">
                        <h1 className="text-[25px] font-bold text-gray-700 leading-4.5 "> {selectedJobStore.selectedJob.job.jobTitle}</h1>
                    </div>

                    <div className=" leading-10 flex gap-[3px] justify-items-center items-center hover:text-blue-800">
                        <p className=" underline">{selectedJobStore.selectedJob.job.company}</p>
                        <img className="h-[15px] w-[15px]" src={linkIconBlack} alt="link icon image black" />
                    </div>
                    <p className="leading-5">{selectedJobStore.selectedJob.job.location}</p>
                    {selectedJobStore.selectedJob.job.salary ? <p className="font-semibold mt-[5px]">Rs {selectedJobStore.selectedJob.job.salary.start} - Rs {selectedJobStore.selectedJob.job.salary.end} a month</p> : ''}

                    <div className=" gap-[20px] items-center flex-wrap hidden md:flex">
                        {selectedJobStore.selectedJob.job.easyApply ? <div onClick={() => { }}
                            className="flex gap-[6px] cursor-pointer justify-items-center items-center">
                            <CustomBlueButton
                                onClick={() => { }}
                                className="h-[40px] flex items-center"
                            >Apply now</CustomBlueButton>
                        </div>
                            : <div className="my-[10px]">
                                <CustomBlueButton><div className="flex justify-items-center items-center"><span>Apply on company site </span><img className="w-[15px] h-[15px] ml-[5px]" src={linkIcon} alt="link icon image" /></div></CustomBlueButton>
                            </div>}
                        <div className="flex px-[10px] py-[12px] bg-gray-300 rounded-[10px] hover:bg-gray-400">
                            <img className="h-[18px] w-[22px]" src={selectedJobStore.selectedJob.job.isFavorite ? favoriteIcon : notInFavoriteIcon} alt="favorite icon image" />
                        </div>
                        <div className="flex px-[10px] py-[12px] bg-gray-300 rounded-[10px] hover:bg-gray-400">
                            <img className="h-[18px] w-[22px]" src={copyLinkIcon} alt="copy Link icon image" />
                        </div>

                    </div>

                </div>

            </div>

            {/* other details// */}
            <div className=" z-5 pt-[20px] border-t-3 border-gray-300 md:overflow-y-scroll md:max-h-66 md:rounded-b-md">
                {/* //job detail..... */}
                <div className=" px-[20px] flex flex-col gap-[20px]">
                    <h1 className="font-bold text-[20px] text-gray-700" >
                        Job details
                    </h1>
                    {selectedJobStore.selectedJob.job.salary ?
                        <div className="flex gap-[10px]">
                            <img className="w-[20px] h-[20px]" src={moneyIcon} alt="money icon image" />

                            <div className="gap-[5px]">
                                <p className="font-bold">Pay</p>
                                <div className="p-[5px] rounded-[8px] bg-gray-200" > Rs {selectedJobStore.selectedJob.job.salary.start} - Rs {selectedJobStore.selectedJob.job.salary.end}</div>
                            </div>
                        </div>
                        : ''}
                    <div className="flex gap-[10px]">


                        {selectedJobStore.selectedJob.job.jobType ?

                            <div className=" flex gap-[10px]">
                                <img className="w-[20px] h-[20px]" src={bagIcon} alt="bag icon image" />
                                <div className="gap-[5px]">
                                    <p className="font-bold">Job type</p>
                                    <div className="p-[5px] rounded-[8px] bg-gray-200" >{selectedJobStore.selectedJob.job.jobType}</div>
                                </div>
                            </div> : ''}
                    </div>

                </div>

                <div className="shadow-xl shadow-gray-400 my-[20px] flex w-full border-[1px] border-gray-300 opacity-70 "></div>


                {/* //Location */}
                <div className=" px-[20px] flex flex-col gap-[20px]">
                    <h1 className="font-bold text-[20px] text-gray-700" >
                        Location
                    </h1>
                    <div className="flex gap-[10px]">
                        <img className="w-[20px] h-[20px]" src={locationIcon} alt="icon location image" />
                        <p>{selectedJobStore.selectedJob.job.location}</p>
                    </div>
                </div>

                <div className="shadow-xl shadow-gray-400 my-[20px] flex w-full border-[1px] border-gray-300 opacity-70 "></div>

                {/* //full job description */}
                <div className=" px-[20px] flex flex-col gap-[20px]">
                    <h1 className="font-bold text-[20px] text-gray-700" >
                        Full job description
                    </h1>
                    <p>
                        key responsibilities:
                    </p>
                    <div className="pl-[20px]">
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores facilis ratione tenetur porro unde laboriosam, sed perspiciatis nesciunt aperiam accusantium maxime aut cumque at sequi quibusdam quas vitae maiores sapiente!</p>
                    </div>
                </div>

                <div className="shadow-xl shadow-gray-400 my-[20px] flex w-full border-[1px] border-gray-300 opacity-70 "></div>

                {/* // report job buttton */}
                <div className="px-[20px] pb-[40px]  grid gap-[20px] max-w-[400px] justify-self-center w-full md:justify-self-start">
                    <div className="w-full md:hidden sticky bottom-[10px]">
                        <CustomBlueButton
                            onClick={() => { }}
                            className="h-[50px] text-[20px] flex items-center w-full justify-center !py-[20px]"
                        >
                            Apply now
                        </CustomBlueButton>
                    </div>
                    <CustomBlueButton className=" bg-gray-200 w-full justify-items-center md:hidden hover:bg-gray-300"
                        onClick={() => { }}>

                        <div className="flex rounded-[10px] p-[2px]">
                            <img className="h-[23px] w-[28px]" src={selectedJobStore.selectedJob.job.isFavorite ? favoriteIcon : notInFavoriteIcon} alt="favorite icon image" />
                        </div>

                    </CustomBlueButton>

                    <CustomBlueButton className="bg-gray-200 w-full hover:bg-gray-300 md:w-[160px] justify-items-center md:justify-self-start"
                        onClick={() => { }}>
                        <div className="gap-[5px] flex items-center ">
                            <img className="w-[25px] h-[25px]" src={flagIcon} alt="flag icon" />
                            <p className="text-gray-800 text-[20px]">Report job</p>
                        </div>
                    </CustomBlueButton>

                </div>
            </div>

            {/* // sm screen buttons */}



        </div>
    )
}