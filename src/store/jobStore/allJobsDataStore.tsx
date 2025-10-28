import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";



interface SalaryRange {
    start: number;
    end: number;
}
type JobType='Full-time'|'Part-time'|"Night-time"

export interface JobInterface {
    id: number;
    jobTitle: string;
    company: string;
    location: string;
    salary?: SalaryRange;
    isFavorite: boolean;
    easyApply?:boolean;
    jobType?:JobType;
}


     


   

interface Jobs {
    allJobs: JobInterface[] | [];


}




interface JobActions {
    addJobs: (newProd: JobInterface) => void;
    removeJob: (id: number) => void;
    changeIsFavorite: (id: number) => void;
    // incrementNumberInCart:(id:number)=>void;
    // decrementNumberInCart:(id:number)=>void;
}



export const initialJObs: JobInterface[] = [
    { id:1,jobTitle:'Medical Officer',company:'abc pakistan',isFavorite:false,location:"islamabad",salary:{start:100000,end:130000},easyApply:true},
    { id:2,jobTitle:'sdawdawdawd',company:'c pakistan',isFavorite:false,location:"mandi",salary:{start:90000,end:100000},jobType:"Full-time"},
    { id:3,jobTitle:'zxcvb',company:'asdwa sodia',isFavorite:false,location:"jambli",salary:{start:200000,end:250000},jobType:"Night-time"},
    { id:4,jobTitle:'developer',company:'dev.pakistan',isFavorite:false,location:"islamabad",salary:{start:70000,end:100000}},
    { id:5,jobTitle:'Medical Officer',company:'abc pakistan',isFavorite:false,location:"islamabad",salary:{start:100000,end:130000}},
    { id:6,jobTitle:'Medical Officer',company:'abc pakistan',isFavorite:false,location:"islamabad",salary:{start:100000,end:130000}},
    { id:7,jobTitle:'Medical Officer',company:'abc pakistan',isFavorite:false,location:"islamabad",salary:{start:100000,end:130000}},
    { id:9,jobTitle:'Medical Officer',company:'abc pakistan',isFavorite:false,location:"islamabad",salary:{start:100000,end:130000}},
    

];



export const JobsStore = create<Jobs & JobActions>()(
    devtools(
        persist(
            ((set) =>
            ({
                allJobs: initialJObs,

                addJobs: (newJob: JobInterface) => set((state) => ({ allJobs: [...state.allJobs, newJob] })),
                removeJob: (id: number) => set((state) => ({ allJobs: state.allJobs.filter((item: JobInterface) => item.id != id) })),
                changeIsFavorite: (id: number) => set((state) => ({
                    allJobs: state.allJobs.map((item) => {
                        if (item.id === id) {
                            item.isFavorite = !item.isFavorite
                            
                        }
                        return item
                    })
                })),
                // incrementNumberInCart: (id: number) => set((state) => ({
                //         allJobs: state.allJobs.map((item) => {
                //             if (item.id === id) {

                //                     item.numberInCart+=1

                //                 console.log(item.id+item.isFavorite.toString()+item.numberInCart)
                //             }
                //             return item
                //         })
                //     })),
                // decrementNumberInCart: (id: number) => set((state) => ({
                //         allJobs: state.allJobs.map((item) => {
                //             if (item.id === id) {
                //                     item.numberInCart-=1
                //                 if(item.numberInCart==0)
                //                 {
                //                     item.isFavorite= false;

                //                 }
                //                 console.log(item.id+item.isFavorite.toString()+item.numberInCart)
                //             }
                //             return item
                //         })
                //     })),


            })),
            {name:"JobsDataStore"}
        )
    )
)