import { Link } from "react-router-dom";

import { useFormik } from "formik";

import * as Yup from "yup";

import "../styles/signin.css";

import { forgotPasswordService }
from "../../services/forgotPasswordService";

function ForgotPassword() {

  const formik = useFormik({

    initialValues: {
      email: "",
    },

    validationSchema: Yup.object({

      email: Yup.string()
        .matches(
          /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,

          "Please enter a valid email address"
        )
        .required("Email is required"),

    }),

    validateOnChange: true,

    validateOnBlur: true,

    onSubmit: (values) => {

      forgotPasswordService(values);

    },

  });

  return (

    <div className="signin-page">

      <div className="signin-box text-center">

        <form onSubmit={formik.handleSubmit}>

          {/* Heading */}
          <h2 className="fw-bold text-white mb-4">
            Forgot Password
          </h2>

          {/* Description */}
          <p className="text-light mb-4">
            Enter your registered email address
            to receive a password reset link.
          </p>

          {/* Email */}
          <div className="my-3">

            <input
              type="email"

              name="email"

              placeholder="Email Address"

              onChange={formik.handleChange}

              onBlur={formik.handleBlur}

              value={formik.values.email}

              className={`form-control ${
                formik.touched.email &&
                formik.errors.email
                  ? "is-invalid"
                  : formik.touched.email
                  ? "is-valid"
                  : ""
              }`}
            />

            {
              formik.touched.email &&
              formik.errors.email && (

                <p className="text-danger text-start mt-1">
                  *{formik.errors.email}
                </p>

              )
            }

          </div>

          {/* Submit */}
          <div className="my-4">

            <button
              type="submit"
              className="
                btn
                btn-primary
                w-100
                fw-semibold
              "

              disabled={!formik.isValid}
            >
              Send Reset Link
            </button>

          </div>

          {/* Back */}
          <div className="my-3">

            <Link
              to="/signin"

              className="
                btn
                btn-outline-primary
                w-100
                fw-semibold
              "
            >
              Back to Sign In
            </Link>

          </div>

        </form>

      </div>

    </div>
  );
}

export default ForgotPassword;
