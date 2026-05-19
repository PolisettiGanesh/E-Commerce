import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { createAccountService } from "../../services/signupService";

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
    <div className="signin-page">

    <div className="signin-box text-center">
      <form onSubmit={formik.handleSubmit}>
      <h2 className="fw-bold text-white mb-4">
  Create Account
</h2>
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
    </div>
  );
}

export default Signup;
