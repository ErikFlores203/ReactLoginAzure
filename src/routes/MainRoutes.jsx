import React ,{ lazy } from "react";
import { Outlet } from "react-router-dom"; 

const Home = lazy(() => import("../pages/index"));

const MainRoutes = {
  path: "/",
  element: <Outlet />,
  children: [
    { index: true, element: <Home /> }, 

    
  ]
};

export default MainRoutes;