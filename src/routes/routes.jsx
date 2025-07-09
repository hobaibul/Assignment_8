import { createBrowserRouter } from "react-router";
import App from "../App";

import Roots from "../Roots/Roots";

import Contact from "../Pages/Contact";
import Blogs from '../Pages/Blogs'
import Booking from "../Pages/Booking";
import Home from "../Pages/Home";
import DoctorsDetails from "../Components/DoctorsDetails";
import ErrorPage from "../Pages/ErrorPage";
import Loader from "../Components/Loader";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    errorElement: <ErrorPage/>,
    children:[
      {
        path: "/",
        hydrateFallbackElement: <Loader></Loader>,
        loader: ()=> fetch('../Doctors.json'),
        Component:Home,
      },
      {
        path: "/contact",
        hydrateFallbackElement: <Loader></Loader>,
        element: <Contact></Contact>
      },
      {
        path: "/Blogs",
        hydrateFallbackElement: <Loader></Loader>,
        loader: () => fetch('../Blog.json'),
        element: <Blogs></Blogs>
      },
      {
        path: "/Booking",
        hydrateFallbackElement: <Loader></Loader>,
        element: <Booking></Booking>
      },
      {
        path:"/DoctorDetails/:id",
        hydrateFallbackElement: <Loader></Loader>,
        loader: ()=> fetch('../Doctors.json'),
        Component: DoctorsDetails
      }
    ]
  },
]);

export default router;