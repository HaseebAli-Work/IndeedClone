import React, { type ReactNode } from 'react';

interface BlueButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: ReactNode;
  onClick?:()=>void  
}

const CustomBlueButton:React.FC<BlueButtonProps> = (props) => {
  return (
    
     <button 
     onClick={props.onClick}
     className={` bg-blue-800 rounded-[12px] hover:bg-blue-900 p-[10px] font-bold text-white whitespace-nowrap cursor-pointer ${props.className}`}>
        {props.children}
     </button>
  );
};

export default CustomBlueButton;
