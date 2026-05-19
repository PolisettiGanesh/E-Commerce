import Home from '../pages/home/Home.jsx';
import Signin from '../pages/sign-in/Signin.jsx';
import Signup from '../pages/sign-up/Signup.jsx';
import ForgotPassword from '../pages/forgot-password/ForgotPassword';
import Profile from '../pages/profile/Profile';
import ProtectedRoute from './ProtectedRoute';
const routes = [
  {
    path: '/',
    element: <Home />,
  },

  {
    path: '/signin',
    element: <Signin />,
  },

  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPassword />,
  },
  {
    path: "/profile",

    element: (

      <ProtectedRoute>

        <Profile />

      </ProtectedRoute>

    ),
  },
];

export default routes;
