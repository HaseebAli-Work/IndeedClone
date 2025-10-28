
import { createBrowserRouter, createRoutesFromElements, Outlet, Route, RouterProvider, Link } from "react-router-dom";
import { Room1 } from "./pages/room1";
import { Room2 } from "./pages/room2";
import { Kitchen } from "./pages/kitchen";
import CustomNavLink from "./components/customNavLink";


export const House = () => {
  return (


    <div className="flex-wrap grid grid-cols-4 gap-2 justify-center items-center bg-gradient-to-r to-lime-300 from-cyan-200 px-[10px]">



      <div className="bg-cyan-400 h-[calc(100vh-40px)] overflow-y-scroll flex flex-col items-center p-[20px] my-[20px] rounded-[20px] border-1 border-gray-300 shadow-lg">
        <h1 className="text-3xl font-bold">React Router Dom <br /> Simple older technique</h1>

        <CustomNavLink to={'/'}>
          Go to Room1
        </CustomNavLink>
        <CustomNavLink to={'room2'}>
          Go to Room2
        </CustomNavLink>
        <CustomNavLink to={'kitchen'}>
          Go to Kitchen
        </CustomNavLink>
        <CustomNavLink to={'FormPractice'}>
          Go to Form Practice
        </CustomNavLink>
        <CustomNavLink to={'userRegisterForm'}>
          Go to User Registeration Form
        </CustomNavLink>
        <CustomNavLink to={'form3'}>
          Go to Form 3
        </CustomNavLink>
        <CustomNavLink to={'lineCharts'}>
          Go to Line Charts
        </CustomNavLink>
        <CustomNavLink to={'barChart'}>
          Go to Bar Chart
        </CustomNavLink>
        <CustomNavLink to={'donutChart'}>
          Go to donut Chart
        </CustomNavLink>

        <CustomNavLink to={'StackedBarChart'}>
          Go to Stacked Bar Chart
        </CustomNavLink>
        <CustomNavLink to={'areaChart'}>
          Go to Area Chart
        </CustomNavLink>
        <CustomNavLink to={'pieChart'}>
          Go to Pie Chart
        </CustomNavLink>
        <CustomNavLink to={'radialBarChart'}>
          Go to Radia Bar Chart
        </CustomNavLink>
        <CustomNavLink to={'spiderChart'}>
          Go to Spider Chart
        </CustomNavLink>
        <CustomNavLink to={'userApiDataPage'}>
          Go to User api data Page
        </CustomNavLink>
        <CustomNavLink to={'postData'}>
          Go to Post method 
        </CustomNavLink>
        <CustomNavLink to={'useEffectRunOnce'}>
          Go to Use Effect Run Once
        </CustomNavLink>
        <CustomNavLink to={'eventBubbling'}>
          Go to Event Bubbling
        </CustomNavLink>
        <CustomNavLink to={'simpleTable'}>
          Go to Tables
        </CustomNavLink>
        <CustomNavLink to={'RHFNavBar'}>
          Go to React Hook Form
        </CustomNavLink>

      </div>
      <div className="bg-lime-400 col-span-3 h-[calc(100vh-60px)] flex flex-col items-center  p-[20px] my-[20px] rounded-[20px] border-1 border-gray-300 shadow-lg ">

        <h1 className="text-1 font-bold">Welcome to my practice</h1>
        <div className="flex justify-items-center h-[600px] w-full">

          <Outlet />
        </div>

      </div>
    </div>

  )
}

// const router = createBrowserRouter(
//     createRoutesFromElements(
//         <Route path="/" element={<House />}>
//             <Route index element={<Room1 />} />
//             <Route path='room2' element={<Room2 />} />
//             <Route path="kitchen" element={<Kitchen />} />
//         </Route >
//     )
// )

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <House />,
//     children: [
//       {
//         index: true,
//         element: <Room1 />
//       },
//       {
//         path: "room1",
//         element: <Room1 />
//       },
//       {
//         path: "room2",
//         element: <Room2 />
//       },
//       {
//         path: "kitchen",
//         element: <Kitchen />
//       }
//     ]
//   }
// ]);
