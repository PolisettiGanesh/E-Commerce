import Home from "../pages/home/Home.jsxHome";
import Signin from "../pages/sign-in/Signin";
import Signup from "../pages/sign-up/Signup";
const routes = [

  {
    path: "/",
    element: <Home />,
  },

  {
    path: "/signin",
    element: <Signin />,
  },

  {
    path: "/signup",
    element: <Signup />,
  },

];

export default routes;
