import React from "react";

import { Link } from "react-router-dom";

import { useForm } from "react-hook-form";

import "../styles/signin.css";

import { forgotPasswordService }
from "../../services/forgotPasswordService";

function ForgotPassword() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  return (

    <div className="signin-page">

      <div className="signin-box text-center">

        <form
          onSubmit={handleSubmit((data) => {
            forgotPasswordService(data);
          })}
        >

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
              {...register("email", {

                required: {
                  value: true,
                  message: "Email Id is required",
                },

                pattern: {
                  value:
                    /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,

                  message:
                    "Please enter a valid email address",
                },

              })}

              className={`form-control ${
                errors.email
                  ? "is-invalid"
                  : ""
              }`}

              type="email"

              placeholder="Email Address"
            />

            {
              errors.email && (

                <p className="text-danger text-start mt-1">
                  *{errors.email.message}
                </p>

              )
            }

          </div>

          {/* Submit */}
          <div className="my-4">

            <button
              className="
                btn
                btn-primary
                w-100
                fw-semibold
              "
              type="submit"
            >
              Send Reset Link
            </button>

          </div>

          {/* Back */}
          <div className="my-3">

            <Link
              className="
                btn
                btn-outline-primary
                w-100
                fw-semibold
              "
              to="/signin"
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
