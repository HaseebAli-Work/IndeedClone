import React, { useState } from 'react';
import {CustomDropDownButton} from "../components/customDropDownButton"
import { PopUpButton } from '../components/popUpButton';
import { JobCard } from '../components/jobCard';
import { JobsStore } from '../store/jobStore/allJobsDataStore';



export const JobsList = () => {
  
const jobsList=JobsStore();
  

  return (
    <div className="flex gap-2 flex-col">
      {jobsList.allJobs.map((item)=>(<JobCard job={item}/>))}
    </div>
  );
}