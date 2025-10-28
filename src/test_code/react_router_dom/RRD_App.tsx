import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import { House } from "./house";
import { Room1 } from "./pages/room1";
import { Room2 } from "./pages/room2";
import { Kitchen } from "./pages/kitchen";
import { WashRoom } from "./components/washRoom";
import { Gallery } from "./components/gallery";
import RouteNotFound from "./pages/error_page";
import { FormPractice } from "./pages/formsPractice";
import { UserRegisterForm } from "./pages/userRegisterForm";
import { Form3 } from "./pages/form3";
import { LineCharts } from "./pages/chartPractice/lineCharts";
import { BarChart } from "./pages/chartPractice/barChart";
import DonutChart from "./pages/chartPractice/donutChart";
import StackedBarChart from "./pages/chartPractice/stackedBarChart";
import AreaChart from "./pages/chartPractice/areaChart";
import PieChart from "./pages/chartPractice/pieChart";
import RadialBarChart from "./pages/chartPractice/radialBarChart";
import RadarChart from "./pages/chartPractice/spiderChart";
import { UserApiDataPage } from "./pages/apiPractice/userApiDataPage";
import { PostData } from "./pages/apiPractice/postData";
import { UseEffectRunOnce } from "./pages/UseEffect/useEffectRunOnce";
import { EventBubblingDemo } from "./pages/eventBubbling/eventBubbling";
import { SimpleTable } from "./pages/tables/simpleTable";
import { RHFNavBar } from "./pages/ReactHookForm/RHFNavBar";
import { RHF1 } from "./pages/ReactHookForm/RHF1";
import { RHF2 } from "./pages/ReactHookForm/RHF2/RHF2";

const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<House />}>
            <Route path="" element={<Room1 />} >
                <Route path="washRoom" element={<WashRoom />} />
                <Route path="gallery" element={<Gallery />} />
            </Route>
            <Route path="room2" element={<Room2 />} />
            <Route path="kitchen" element={<Kitchen />} />
            <Route path="FormPractice" element={<FormPractice />} />
            <Route path="userRegisterForm" element={<UserRegisterForm />} />
            <Route path="form3" element={<Form3 />} />
            <Route path="lineCharts" element={<LineCharts />} />
            <Route path="barChart" element={<BarChart />} />
            <Route path="donutChart" element={<DonutChart />} />
            <Route path="StackedBarChart" element={<StackedBarChart />} />
            <Route path="areaChart" element={<AreaChart />} />
            <Route path="pieChart" element={<PieChart />} />
            <Route path="radialBarChart" element={<RadialBarChart />} />
            <Route path="spiderChart" element={<RadarChart />} />
            <Route path="userApiDataPage" element={<UserApiDataPage />} />
            <Route path="postData" element={<PostData />} />
            <Route path="useEffectRunOnce" element={<UseEffectRunOnce />} />
            <Route path="eventBubbling" element={<EventBubblingDemo />} />
            <Route path="simpleTable" element={<SimpleTable />} />

            <Route path="RHFNavBar" element={<RHFNavBar />} >
                <Route path="" element={<RHF1 />} />
                <Route path="RHF2" element={<RHF2 />} />
            </Route>


            <Route path="*" element={<RouteNotFound />} />


        </Route>
    )
)

export const RRDApp = () => {
    return (
        <RouterProvider router={router} />

    )
}