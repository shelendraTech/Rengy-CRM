import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";

import {
  useSigninMutation,
} from "../features/api/apiSlice.js";

import {
  setCredentials,
} from "../features/auth/authSlice.js";

const Login = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const [signin, { isLoading }] =
    useSigninMutation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  // =========================
  // HANDLE INPUT
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };


  // =========================
  // HANDLE LOGIN
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      const response = await signin(formData).unwrap();

      // Save user + access token
      dispatch(
        setCredentials({
          user: response.user,
          accessToken: response.accessToken,
        })
      );

      // Redirect to contacts
      navigate("/contacts");

    } catch (error) {
      setError(
        error?.data?.message ||
        "Login failed. Please try again."
      );
    }
  };


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        {/* Heading */}

        <h1 className="text-3xl font-bold text-gray-900 text-center">
          Welcome Back
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Login to your CRM account
        </p>


        {/* Error */}

        {error && (
          <div className="mt-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}


        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-5"
        >

          {/* Email */}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>


          {/* Password */}

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>


          {/* Submit */}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>

        </form>


        {/* Signup */}

        <p className="mt-6 text-center text-sm text-gray-600">

          Don't have an account?{" "}

          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Sign up
          </button>

        </p>

      </div>

    </div>
  );
};

export default Login;