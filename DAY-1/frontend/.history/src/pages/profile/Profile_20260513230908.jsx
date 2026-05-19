import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

import { useAuth }
from "../context/AuthContext";

const Profile = () => {

  const { user } = useAuth();

  return (

    <>
      <Navbar />

      <div className="container py-5 mt-5">

        <div className="card p-5 shadow border-0">

          <h1 className="fw-bold mb-4">
            My Profile
          </h1>

          <h4>
            Username:
            {" "}
            {user?.username}
          </h4>

          <h5 className="mt-3">
            Email:
            {" "}
            {user?.email}
          </h5>

        </div>

      </div>

      <Footer />
    </>
  );
};

export default Profile;
