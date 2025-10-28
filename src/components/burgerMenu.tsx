import React, { useState, } from 'react';
import grayArroeIcon from "../assets/icons/arrowGray.png";
import whiteArrowIcon from "../assets/icons/arrowWhite.png";
import cancleIcon from "../assets/icons/cancle.png";
interface CustomDropDownButton extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  options: string[];
  optionClassName?: string;
  labelClassName?: string;
  isOpen: boolean;
  onToggle: () => void;
}



export const BurgerMenu: React.FC<CustomDropDownButton> = (props) => {


  const [dropDownLabel, setDropDownLable] = useState<string>(props.label?props.label:'')
  const changeLabel = (text: string) => {
    setDropDownLable(text);
  }
  const [optionSelected, setOptionSelected] = useState<boolean>(false)
  const selected = () => {
    setOptionSelected(true);
  }

  const handleOnClick = (text: string) => {
    changeLabel(text);
    setOptionSelected(true)
    props.onToggle();
  }

  const setDefault=()=>{
    changeLabel(props.label?props.label:'');
    setOptionSelected(false);
  }

  

  return (
    <div className="relative inline-block z-15">
      <div
        onClick={props.onToggle}
        className={`p-[2.5px] bg-transparent rounded-[8px] ${props.isOpen ? 'border-[1.4px] border-blue-900' : ''}`}>
        <div className={`" border-none px-[25px] text-[12px] font-semibold gap-[10px] py-[10px] inline-flex justify-center items-center w-full rounded-md border   shadow-sm hover:bg-gray-400 " ${props.label=='Within 10 miles'? "bg-gray-700 text-white":optionSelected?"bg-gray-700 text-white":"bg-gray-300 text-gray-700"}`}>
          <button>
            {dropDownLabel}
          </button>
          {props.label=='Within 10 miles'? 
            <img src={whiteArrowIcon} alt="white arrow icon image"
              className='h-[7px]' />
          : 
            optionSelected? 
            <img
            className='h-[10px]'
            onClick={setDefault}
            src={cancleIcon} alt="cross icon image" />
             : 
            <img src={grayArroeIcon} alt="white arrow icon image"
              className='h-[7px]' />
          }
          

        </div>
      </div>

      {props.isOpen && (
        <div className="origin-top-left absolute left-0 mt-[1px] w-48 rounded-[10px] shadow-gray-400 shadow-sm bg-white ">
          <div className="py-2 mx-3">
            {props.options.map((option, index) => (
              <button
                key={index}
                className={`" text-left block rounded-[10px] px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left" ${props.optionClassName}`}
                onClick={() => handleOnClick(`${option}`)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};



