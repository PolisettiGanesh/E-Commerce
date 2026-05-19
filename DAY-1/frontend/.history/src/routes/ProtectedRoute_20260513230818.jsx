import { Navigate }
from "react-router-dom";

import { useAuth }
from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {

  const {
    user,
    loading,
  } = useAuth();

  /* Loading */
  if (loading) {

    return (
      <h2 className="text-center mt-5">
        Loading...
      </h2>
    );
  }

  /* Not Logged In */
  if (!user) {

    return <Navigate to="/signin" />;
  }

  /* Logged In */
  return children;
};

export default ProtectedRoute;
