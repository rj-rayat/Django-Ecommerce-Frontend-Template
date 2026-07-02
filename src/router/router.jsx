
import {
  createBrowserRouter,
} from "react-router";
import Home from "../Pages/Home/Home";
import MainLayout from "../components/Layouts/MainLayout";
import Store from "../Pages/store/store";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout/>,
    children:[
        {index:true, path:"/", element: <Home/>},
        {path:"/store", element: <Store/>},
    ]
  },
]);
