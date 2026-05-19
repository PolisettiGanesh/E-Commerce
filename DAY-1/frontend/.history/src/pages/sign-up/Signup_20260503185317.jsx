// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { useForm } from "react-hook-form";
// import { createAccountService } from "./signupService";

// function Signup() {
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
//           createAccountService(data, navigate);
//         })}
//       >
//         <h2 className="text-primary fw-bold">Sign Up</h2>
//         <div className="my-3 form-group">
//           <input
//             {...register("username", {
//               required: { value: true, message: "username is required" },
//               minLength: {
//                 value: 3,
//                 message: "Minimum add 3 char's to create username",
//               },
//               pattern: {
//                 value: /^[a-zA-Z]+$/,
//                 message: "Username can only contain letters (a-z, A-Z)",
//               },
//             })}
//             className="w-100 form-control"
//             type="text"
//             placeholder="username"
//           />
//           <p style={{ color: "red", textAlign: "left" }}>
//             {errors.username && "*" + errors.username.message}
//           </p>
//         </div>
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
//               pattern: {
//                 value:
//                   /^(?=[a-zA-Z0-9])(?=.*[A-Z])(?=.*[a-z])(?=.*\d)[a-zA-Z0-9_@$]{8,}$/,
//                 message:
//                   "Password must be at least 8 characters with one uppercase, one lowercase, one number, and optional special characters (_@$). Cannot start with special character.",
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
//             value="Sign Up"
//           />
//         </div>
//         <div className="my-3 form-group">
//           <Link to="/sign-in">
//             <input
//               className="w-100 btn btn-outline-primary"
//               type="button"
//               value="I already have an account"
//             />
//           </Link>
//         </div>
//       </form>
//     </div>
//   );
// }

// export default Signup;



import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { createAccountService } from "./signupService";

function Signup() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    validationSchema: Yup.object({
      username: Yup.string()
        .min(3, "Minimum 3 characters required")
        .matches(/^[a-zA-Z]+$/, "Only letters allowed")
        .required("Username is required"),

      email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),

      password: Yup.string()
        .matches(
          /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/,
          "Must contain 8 chars, uppercase, lowercase, number"
        )
        .required("Password is required"),

      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm your password"),
    }),

    onSubmit: (values) => {
      createAccountService(values, navigate);
    },
  });

  return (
    <div className="shadow w-25 text-center mx-auto my-5 p-3">
      <form onSubmit={formik.handleSubmit}>
        <h2 className="text-primary fw-bold">Sign Up</h2>

        {/* Username */}
        <div className="my-3">
          <input
            type="text"
            name="username"
            className="form-control"
            placeholder="Username"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.username}
          />
          {formik.touched.username && formik.errors.username && (
            <p className="text-danger text-start">
              *{formik.errors.username}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="my-3">
          <input
            type="email"
            name="email"
            className="form-control"
            placeholder="Email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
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
            className="form-control"
            placeholder="Password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.password}
          />
          {formik.touched.password && formik.errors.password && (
            <p className="text-danger text-start">
              *{formik.errors.password}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="my-3">
          <input
            type="password"
            name="confirmPassword"
            className="form-control"
            placeholder="Confirm Password"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.confirmPassword}
          />
          {formik.touched.confirmPassword &&
            formik.errors.confirmPassword && (
              <p className="text-danger text-start">
                *{formik.errors.confirmPassword}
              </p>
            )}
        </div>

        {/* Submit */}
        <div className="my-3">
          <button className="btn btn-primary w-100">
            Sign Up
          </button>
        </div>

        {/* Navigation */}
        <div className="my-3">
          <Link to="/sign-in" className="btn btn-outline-primary w-100">
            I already have an account
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Signup;
