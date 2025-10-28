
import { Outlet } from "react-router-dom"
import { NavBar } from "./modules/navBar"


export const App=()=>{



  return(
    <div>
      <div>
        <NavBar/>
      </div>
    <div className="w-full">
      <Outlet/>
    </div>
    </div>
  )
}