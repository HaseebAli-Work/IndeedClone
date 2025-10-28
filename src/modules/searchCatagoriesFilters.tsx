import React, { useState } from 'react';
import {CustomDropDownButton} from "../components/customDropDownButton"
import { PopUpButton } from '../components/popUpButton';

export const SearchCatagoriesFilters = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleToggle = (dropdownName: string) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  return (
    <div className="flex gap-2 flex-wrap ">
      <div>
        <CustomDropDownButton 
          label="Pay" 
          options={['All Catagories','Rs 60000+/month','Rs 80000+/month','Rs 100000+/month']} 
          isOpen={openDropdown === 'pay'}
          onToggle={() => handleToggle('pay')}
        />
      </div>
      <div>
        <CustomDropDownButton 
          label="Within 10 miles" 
          options={['Exact location only', 'Within 5 miles', 'Within 10 miles', 'Within 15 miles', 'Within 20 miles', 'Within 25 miles']}
          isOpen={openDropdown === 'distance'}
          onToggle={() => handleToggle('distance')}
        />
      </div>
      <div>
        <CustomDropDownButton 
          label="Company" 
          options={['All companies', 'Company A', 'Company B', 'Company C', 'Company D', 'Company E']}
          isOpen={openDropdown === 'company'}
          onToggle={() => handleToggle('company')}
        />
      </div>
      <div>
        <PopUpButton 
        label="Job type" 
          options={['A', ' B', ' C', ' D', ' E']}
          isOpen={openDropdown === 'jobType'}
          onToggle={() => handleToggle('jobType')}
        />
      </div>
      <div>
        <CustomDropDownButton 
          label="Job Language" 
          options={['English']}
          isOpen={openDropdown === 'language'}
          onToggle={() => handleToggle('language')}
        />
      </div>
      <div>
        <CustomDropDownButton 
          label="Location" 
          options={['A', "B", "C", "D", "E"]}
          isOpen={openDropdown === 'location'}
          onToggle={() => handleToggle('location')}
        />
      </div>
      <div>
        <CustomDropDownButton 
          label="Date Posted" 
          options={['A', "B", "C", "D", "E"]}
          isOpen={openDropdown === 'date'}
          onToggle={() => handleToggle('date')}
        />
      </div>
    </div>
  );
}