Replace your entire `Signup.jsx` with this updated professional version 🔥

```jsx id="k8m4xp"
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

import "../styles/signin.css";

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
        .matches(
          /^[a-zA-Z]+$/,
          "Only letters allowed"
        )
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
        .oneOf(
          [Yup.ref("password")],
          "Passwords must match"
        )
        .required("Confirm your password"),

    }),

    validateOnChange: true,
    validateOnBlur: true,

    onSubmit: (values) => {
      createAccountService(values, navigate);
    },

  });

  return (

    <div className="signin-page">

      <div className="signin-box text-center">

        <form onSubmit={formik.handleSubmit}>

          {/* Heading */}
          <h2 className="fw-bold text-white mb-4">
            Create Account
          </h2>

          {/* Username */}
          <div className="my-3">

            <input
              type="text"
              name="username"
              placeholder="Username"

              onChange={formik.handleChange}
              onBlur={formik.handleBlur}

              value={formik.values.username}

              className={`form-control ${
                formik.touched.username &&
                formik.errors.username
                  ? "is-invalid"
                  : formik.touched.username
                  ? "is-valid"
                  : ""
              }`}
            />

            {
              formik.touched.username &&
              formik.errors.username && (

                <p className="text-danger text-start mt-1">
                  *{formik.errors.username}
                </p>

              )
            }

          </div>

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
                formik.touched.password &&
                formik.errors.password
                  ? "is-invalid"
                  : formik.touched.password
                  ? "is-valid"
                  : ""
              }`}
            />

            {
              formik.touched.password &&
              formik.errors.password && (

                <p className="text-danger text-start mt-1">
                  *{formik.errors.password}
                </p>

              )
            }

          </div>

          {/* Confirm Password */}
          <div className="my-3">

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"

              onChange={formik.handleChange}
              onBlur={formik.handleBlur}

              value={formik.values.confirmPassword}

              className={`form-control ${
                formik.touched.confirmPassword &&
                formik.errors.confirmPassword
                  ? "is-invalid"
                  : formik.touched.confirmPassword
                  ? "is-valid"
                  : ""
              }`}
            />

            {
              formik.touched.confirmPassword &&
              formik.errors.confirmPassword && (

                <p className="text-danger text-start mt-1">
                  *{formik.errors.confirmPassword}
                </p>

              )
            }

          </div>

          {/* Submit */}
          <div className="my-4">

            <button
              type="submit"
              className="btn btn-primary w-100 fw-semibold"
              disabled={!formik.isValid}
            >
              Sign Up
            </button>

          </div>

          {/* Navigation */}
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
              I already have an account
            </Link>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Signup;
```
