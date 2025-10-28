import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { type JobInterface } from "./allJobsDataStore";



export interface jobDetailFormInterface {
    job:JobInterface;
}





   






interface JobDetailFormActions {
    changeSelectedJob: (newSelectedJob: jobDetailFormInterface) => void;
    // incrementNumberInCart:(id:number)=>void;
    // decrementNumberInCart:(id:number)=>void;
}



const initialSelectedJob:jobDetailFormInterface={job:
    { id:1,jobTitle:'Medical Officer',company:'abc pakistan',isFavorite:false,location:"islamabad",salary:{start:100000,end:130000},easyApply:true}
};




export const SelectedJobDetailStore = create<{
    selectedJob: jobDetailFormInterface;
} & JobDetailFormActions>()(
    devtools(
        persist(
            ((set) => ({
                selectedJob: initialSelectedJob,

                changeSelectedJob: (newSelectedJob: jobDetailFormInterface) => 
                    set(() => ({ selectedJob: newSelectedJob })),
            })),
            { name: "JobsDataStore" }
        )
    )
);