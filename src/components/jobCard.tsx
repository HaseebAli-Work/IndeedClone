// import type { Product } from "../store/productStore"
// import cartIcon from '../assets/cartIcon.svg';
// import { CartStore } from "../store/cartStrore";
import favoriteIcon from "../assets/icons/favorite.png";
import notInFavoriteIcon from "../assets/icons/notInFavorite.png";
import blueArrow from "../assets/icons/blueArrow.png";

import type { JobInterface } from "../store/jobStore/allJobsDataStore";
import { SelectedJobDetailStore } from "../store/jobStore/JobFormDataStore";

export const JobCard: React.FC<{ job: JobInterface }> = (props) => {


const selectedJobStore=SelectedJobDetailStore()

    return (
        <div 
        onClick={()=>{selectedJobStore.changeSelectedJob({job:props.job})}}
        className="group grid gap-[10px] grid-cols-1 w-full rounded-[20px] shadow-lg border-1 border-gray-300 justify-items-start p-[20px]">

            <div className="flex items-center justify-between w-full mb-[10px]">
                <h1 className="text-[20px] font-bold text-black leading-4.5 group-hover:border-b-[1px] group-hover:border-black truncate "> {props.job.jobTitle}</h1>
                <img className="h-[18px] w-[22px] " src={props.job.isFavorite ? favoriteIcon : notInFavoriteIcon} alt="favorite icon image" />
            </div>

            <p className="leading-4">{props.job.company}</p>
            <p className="leading-1">{props.job.location}</p>
            {props.job.salary? <p className="font-semibold mt-[5px] ml-[5px]">Rs {props.job.salary.start} - Rs {props.job.salary.end} a month</p> : ''}
            
            {props.job.easyApply? <div onClick={() => { }}
                className="flex gap-[6px] cursor-pointer justify-items-center items-center">
                <img className="w-[20px]" src={blueArrow} alt="blue arrow icon image" />
                <p className="">
                    Easily apply
                </p>
            </div> 
            : '' }




            
        </div>
    )
}