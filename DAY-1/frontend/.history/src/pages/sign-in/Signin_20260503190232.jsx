// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useForm } from "react-hook-form";
// import { signinService } from "./signinService";

// function Signin({ login }) {
//   const navigate = useNavigate();
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();

//   return (
//     <div className="shadow w-25 text-center mx-auto my-5 p-3">
//       <form
//         onSubmit={handleSubmit((data) => {
//           signinService(data, navigate, login);
//         })}
//       >
//         <h2 className="text-primary fw-bold">Sign In</h2>
//         <div className="my-3 form-group">
//           <input
//             {...register("email", {
//               required: { value: true, message: "Email Id is required" },
//               pattern: {
//                 value: /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
//                 message:
//                   "Please enter a valid email address (e.g., user@example.com)",
//               },
//             })}
//             className="w-100 form-control"
//             type="email"
//             placeholder="email id"
//           />
//           <p style={{ color: "red", textAlign: "left" }}>
//             {errors.email && "*" + errors.email.message}
//           </p>
//         </div>
//         <div className="my-3 form-group">
//           <input
//             className="w-100 form-control"
//             type="password"
//             placeholder="password"
//             {...register("password", {
//               required: { value: true, message: "Password is required" },
//               minLength: {
//                 value: 6,
//                 message: "Password must be at least 6 characters",
//               },
//             })}
//           />
//           <p style={{ color: "red", textAlign: "left" }}>
//             {errors.password && "*" + errors.password.message}
//           </p>
//         </div>
//         <div className="my-3 form-group">
//           <input
//             className="w-100 btn btn-outline-primary"
//             type="submit"
//             value="Sign In"
//           />
//         </div>
//         <div className="my-3 form-group">
//           <Link
//             className="w-100 btn btn-outline-primary d-block"
//             to="/forgot-password"
//           >
//             Forgot Password
//           </Link>
//         </div>
//         <div className="my-3 form-group">
//           <Link className="w-100 btn btn-outline-primary d-block" to="/sign-up">
//             I don't have an account
//           </Link>
//         </div>
//       </form>
//     </div>
//   );
// }

// export default Signin;

//------------------------------------------------------------------------------------
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { signinService } from "./signinService";

function Signin({ login }) {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: Yup.object({
      email: Yup.string()
        .matches(
          /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
          "Please enter a valid email (e.g., user@example.com)"
        )
        .required("Email is required"),

      password: Yup.string()
        .min(8, "Minimum 8 characters required")
        .max(20, "Maximum 20 characters allowed")
        .matches(
          /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/,
          "Must contain at least 1 uppercase, 1 lowercase, and 1 number"
        )
        .required("Password is required"),
    }),

    validateOnChange: true,
    validateOnBlur: true,

    onSubmit: (values) => {
      signinService(values, navigate, login);
    },
  });

  return (
    <div className="shadow w-25 text-center mx-auto my-5 p-3">
      <form onSubmit={formik.handleSubmit}>
        <h2 className="text-primary fw-bold">Sign In</h2>

        {/* Email */}
        <div className="my-3">
          <input
            type="email"
            name="email"
            placeholder="Email ID"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            className={`form-control ${
              formik.touched.email && formik.errors.email
                ? "is-invalid"
                : formik.touched.email
                ? "is-valid"
                : ""
            }`}
          />
          {formik.touched.email && formik.errors.email && (
            <p className="text-danger text-start">
              *{formik.errors.email}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="my-3">
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
            className={`form-control ${
              formik.touched.password && formik.errors.password
                ? "is-invalid"
                : formik.touched.password
                ? "is-valid"
                : ""
            }`}
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-danger text-start">
              *{formik.errors.password}
            </p>
          )}
        </div>

        {/* Submit */}
        <div className="my-3">
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={!formik.isValid}
          >
            Sign In
          </button>
        </div>

        {/* Forgot Password */}
        <div className="my-3">
          <Link
            className="w-100 btn btn-outline-primary d-block"
            to="/forgot-password"
          >
            Forgot Password
          </Link>
        </div>

        {/* Signup */}
        <div className="my-3">
          <Link
            className="w-100 btn btn-outline-primary d-block"
            to="/sign-up"
          >
            I don't have an account
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Signin;
