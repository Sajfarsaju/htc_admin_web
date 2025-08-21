import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// import { loginSuccess } from "../store/slices/authSlice";
// import { useDispatch } from "react-redux";
// import { apiPost } from "../utils/axiosApi";
import { FiMail, FiLock, FiEye } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

const SignInPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  // const dispatch = useDispatch();

  const handleSignUpClick = (e) => {
    e.preventDefault();
    navigate("/signup");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg("");
    setLoading(true);
    // try {
    //   const response = await apiPost(
    //     "/signin",
    //     { email, password },
    //     { withCredentials: true }
    //   );
    //   console.log("Response:", response);
    //   if (response.status === 200) {
    //     const { access_token, user } = response.data;
    //     dispatch(
    //       loginSuccess({
    //         token: access_token,
    //         user: user,
    //         role: user.role_name,
    //         isAuthenicated: true,
    //       })
    //     );
    //     navigate("/");
    //   }
    // } catch (error) {
    //   if (error.response && error.response.data && error.response.data.detail) {
    //     setErrorMsg(error.response.data.detail);
    //   } else if (error.response && error.response.status === 401) {
    //     setErrorMsg("Invalid email or password.");
    //   } else if (error.response && error.response.status === 403) {
    //     setErrorMsg("Your account is not active. Please contact support.");
    //   } else {
    //     setErrorMsg("An unexpected error occurred. Please try again.");
    //   }
    // } finally {
    //   setLoading(false);
    // }
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
      <div className="bg-white  rounded-3xl  p-8 w-full max-w-xl shadow-lg">
        {/* Logo */}
        <div className="mb-8 text-center">
          <span className="text-blue-700 font-black font-sans text-2xl">
            logo
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Error Message */}
          {errorMsg && (
            <div
              className="rounded-md bg-red-50 p-3 text-center text-sm font-medium text-red-600"
              data-testid="signin-error"
            >
              {errorMsg}
            </div>
          )}

          {/* Email or Username */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Email or Username
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiMail className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email or username"
                className="w-full pl-10 pr-3 py-3 bg-gray-100 rounded border border-gray-200 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
                autoFocus
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiLock className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-10 pr-10 py-3 bg-gray-100 rounded border border-gray-200 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
                autoComplete="current-password"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <FiEye className="h-4 w-4 text-gray-400 cursor-pointer" />
              </div>
            </div>
          </div>

          {/* Remember Me and Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center text-sm text-gray-700">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              Remember me
            </label>
            <a href="#" className="text-sm text-blue-700 hover:text-blue-800">
              Forgot password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-800 hover:bg-blue-900 text-white rounded text-sm font-medium disabled:bg-blue-300 disabled:cursor-not-allowed"
          >
            {loading ? "Signing In..." : "Login to Admin Panel"}
          </button>

          {/* OR LOGIN WITH Separator */}
          <div className="flex items-center my-6 text-xs text-gray-500">
            <hr className="flex-grow border-t border-gray-300" />
            <span className="mx-3 uppercase">or login with</span>
            <hr className="flex-grow border-t border-gray-300" />
          </div>

          {/* Google Login Button */}
          <button
            type="button"
            className="w-full border rounded p-3 flex items-center justify-center text-sm text-gray-700 hover:bg-gray-50"
          >
            <FcGoogle className="w-5 h-5 mr-2" />
            Google
          </button>

          {/* Sign Up Link */}
          <p className="mt-4 text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <a
              href="#"
              className="text-blue-700 hover:text-blue-800"
              onClick={handleSignUpClick}
            >
              Sign up here
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignInPage;
