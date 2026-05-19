import axios from "axios";
import { toast } from "react-toastify";

const signup_api = "http://localhost:5500/api/users/signup";

export async function createAccountService(data, navigate) {
  try {
    const res = await axios.post(signup_api, data);

    if (res.data.ok) {
      toast.success("Account Created Successfully", {
        autoClose: 1000,
      });

      console.log("Signup Success:", res.data);

      // Navigate to signin page
      setTimeout(() => {
        navigate("/signin");
      }, 1500);

    } else {
      toast.error(res.data.message, {
        autoClose: 1000,
      });
    }

  } catch (error) {
    console.log("Signup Error:", error);

    toast.error(
      error.response?.data?.message ||
      "Failed to Create Account",
      {
        autoClose: 1000,
      }
    );
  }
}
