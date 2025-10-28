import CustomNavLink from "../../components/customNavLink"
import { Outlet } from "react-router-dom";

export const RHFNavBar = () => {
    return (
        <div className="w-full">

            <div className="flex w-full h-[70px]">
                <CustomNavLink to={''} >
                    Go to RHF1
                </CustomNavLink>
                <CustomNavLink to={'RHF2'} >
                    Go to RHF2
                </CustomNavLink>
            </div>

            <div>
                <Outlet />
            </div>

        </div>
    )
}