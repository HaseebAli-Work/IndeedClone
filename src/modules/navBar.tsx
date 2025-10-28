import CustomNavLink from "../components/customNavLink"
import logo from "../assets/logo/logo.png";
import { NavLink, useNavigate } from "react-router-dom";
import CustomBlueButton from "../components/customBlueButton";
import personIcon from "../assets/icons/personWhite.png" 
import BurgerMenuIcon from "../assets/icons/burgerMenu.png" 

let burgerMenusize:number=45;

export const NavBar = () => {

    const navigate = useNavigate();

    return (

        <div className="px-[20px] flex flex-wrap items-center justify-between justify-items-center  gap-[20px] py-[10px] lg:py-[0px] lg:border-1 lg:border-gray-300 lg:border-dotted ">
            <div className="flex items-center justify-between justify-items-center  lg:gap-[20px]">

                <img
                    onClick={() => { navigate('/') }}
                    className="inline-flex h-[27px] lg:h-[40px]  "
                    src={logo} alt="indeed logo" />

                <CustomNavLink to={'/'} className="hidden lg:block">
                    Home
                </CustomNavLink>
                <CustomNavLink to={'company'}  className="hidden lg:block">
                    Company reviews
                </CustomNavLink>
            </div>

            <div className="flex items-center lg:gap-[20px]">

                <CustomNavLink to={'signIn'} className="hidden lg:block">
                    Sign in
                </CustomNavLink>
                <CustomBlueButton className=" py-[6px] !rounded-[8px] lg:hidden">
                    <div className="flex gap-[6px] px-[10px] justify-center items-center text-[16px]">
                        <img className="w-[20px] h-[20px]" src={personIcon} alt="icon image" />
                        <p>Sign in</p>
                    </div>
                </CustomBlueButton>

                <div 
                onClick={()=>{}}
                className=" mx-[2px] h-[47px] w-[47px]  items-center justify-items-center hover:border-b-2 hover:border-blue-800  cursor-pointer lg:hidden ">
                    <img 
                    className=" h-[44.5px] w-[44.5px]  hover:bg-blue-50 rounded-[5px] p-[10px] bg-transparent" 
                    src={BurgerMenuIcon} alt='Burger Menu image' />
                </div>

                <div className=" h-[25px] border-[1px] border-gray-400 opacity-50 hidden lg:inline-flex"></div>
                <CustomNavLink to={'postJob'} className="hidden lg:block">
                    Employers/Post Job
                </CustomNavLink>

            </div>


        </div>
    )
}