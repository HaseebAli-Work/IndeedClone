import { Outlet } from "react-router-dom"
import CustomNavLink from "../components/customNavLink"

export  const Room1=()=>{
    return(
        <div className=" p-[20px] text-center m-[10px] rounded-[20px] border-dotted border-4 border-gray-300 shadow-lg">
            <h1 className="text-2xl font-serif ">This is Room No.1</h1>
            <p> Welcome! This is girls room </p>
            <div className="flex">
                <CustomNavLink to={'washRoom'}>
                    check washRoom
                </CustomNavLink>
                <CustomNavLink to={'gallery'}>
                    check gallery
                </CustomNavLink>
            </div>
                <div>
                    <Outlet/>
                </div>
        </div>
    )
}