import axios from "axios";

import { toast }
from "react-toastify";

const signin_api =
  "http://localhost:5500/api/users/signin";

export function signinService(
  data,
  navigate,
  login
) {

  axios

    .post(signin_api, data)

    .then((res) => {

      if (res.data.ok) {

        /* Context Login */
        login(res.data);

        toast.success(
          "Login Successful",
          {
            autoClose: 1000,
          }
        );

        navigate("/");

      } else {

        throw Error(res.data.message);

      }

    })

    .catch((error) => {

      toast.error(

        error.response?.data?.message ||

        "Login failed",

        {
          autoClose: 1000,
        }
      );

    });
}
