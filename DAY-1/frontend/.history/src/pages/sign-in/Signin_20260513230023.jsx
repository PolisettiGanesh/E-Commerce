import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { signinService } from '../../services/signinService';
import './Signin.css';
import { useAuth } from '../../context/AuthContext';
function Signin({ login }) {
  const navigate = useNavigate();
  const { login } = useAuth();
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },

    validationSchema: Yup.object({
      email: Yup.string()
        .matches(
          /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
          'Please enter a valid email (e.g., user@example.com)'
        )
        .required('Email is required'),

      password: Yup.string()
        .min(8, 'Minimum 8 characters required')
        .max(20, 'Maximum 20 characters allowed')
        .matches(
          /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/,
          'Must contain at least 1 uppercase, 1 lowercase, and 1 number'
        )
        .required('Password is required'),
    }),

    validateOnChange: true,
    validateOnBlur: true,

    onSubmit: (values) => {
      signinService(values, navigate, login);
    },
  });

  return (
    <div className="signin-page">
      <div className="signin-box text-center">
        <form onSubmit={formik.handleSubmit}>
          <h2 className=" text-white mb-4">Welcome Back</h2>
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
                  ? 'is-invalid'
                  : formik.touched.email
                    ? 'is-valid'
                    : ''
              }`}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-danger text-start">*{formik.errors.email}</p>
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
                  ? 'is-invalid'
                  : formik.touched.password
                    ? 'is-valid'
                    : ''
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
    </div>
  );
}

export default Signin;
