import React from 'react';
import { NavLink } from 'react-router-dom';

interface NavLinkProps{
    to:any;
    children:any
    classNameActive?:string
    classNameNotActive?:string
    className?:string
}

const CustomNavLink:React.FC<NavLinkProps> = (props) => {
  return (
    
     <div className='flex'>
       <NavLink
      to={props.to}
      className={({ isActive }) =>
        isActive
          ? ` "  border-b-2 border-blue-800 py-[17px] w-full text-gray-500 text-center   cursor-pointer text-[15px] " ${props.className} ${props.classNameActive} `
          : ` "  hover:border-b-2 hover:border-blue-800 py-[17px] w-full cursor-pointer text-gray-500  text-center text-[15px]"  ${props.className} ${props.classNameNotActive} `

      }
    >
      <p>{props.children}</p>
    </NavLink>
     </div>
  );
};

export default CustomNavLink;
