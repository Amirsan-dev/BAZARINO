import AppLayout from "../Components/Layouts/AppLayout";
import Home from "../pages/Home/page";
import NotFound from "../pages/NotFound/page";
import AuthLayout from "../Components/Layouts/AuthLayout";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
