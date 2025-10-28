import React from 'react';
import { NavLink } from 'react-router-dom';

interface NavLinkProps{
    to:any;
    children:any
}

const CustomNavLink:React.FC<NavLinkProps> = (props) => {
  return (
    <NavLink 
      to={props.to}
      className={({ isActive }) =>
        isActive
          ? "font-bold p-[10px] w-full text-center m-[10px] rounded-[20px] border-1 border-gray-300 shadow-lg cursor-pointer"
          : "p-[10px] w-full text-center m-[10px] rounded-[20px] border-1 border-gray-300 shadow-lg cursor-pointer"
      }
    >
      {props.children}
    </NavLink>
  );
};

export default CustomNavLink;
