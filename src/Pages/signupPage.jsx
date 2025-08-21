import React, { useState } from "react";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiEye,
  FiUserCheck,
  FiChevronDown,
} from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "Admin",
    agreedToTerms: false,
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSignInClick = (e) => {
    e.preventDefault();
    navigate("/signin");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
      <form
        className="bg-white rounded-md p-6 w-full max-w-md border border-gray-200 shadow-lg"
        onSubmit={handleSubmit}
      >
        <div className="mb-4 flex justify-center">
          <div className="mb-2">
            <span className="text-blue-700 font-black font-sans text-xl">
              logo logo
            </span>
          </div>
        </div>
        {/* Full Name */}
        <label className="block text-sm font-bold text-gray-700 mb-1">
          Full Name
        </label>
        <div className="relative mt-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiUser className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full pl-10 pr-3 py-2 bg-gray-100 rounded border border-gray-200 text-sm text-gray-700 placeholder-gray-500"
          />
        </div>
        {/* Email Address */}
        <label className="block text-sm font-bold text-gray-700 mb-1 mt-3">
          Email Address
        </label>
        <div className="relative mt-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiMail className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full pl-10 pr-3 py-2 bg-gray-100 rounded border border-gray-200 text-sm text-gray-900 placeholder-gray-500"
          />
        </div>
        {/* Phone Number */}
        <label className="block text-sm font-bold text-gray-700 mb-1 mt-3">
          Phone Number (Optional)
        </label>
        <div className="relative mt-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiPhone className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            className="w-full pl-10 pr-3 py-2 bg-gray-100 rounded border border-gray-200 text-sm text-gray-900 placeholder-gray-500"
          />
        </div>
        {/* Password */}
        <label className="block text-sm font-bold text-gray-700 mb-1 mt-3">
          Password
        </label>
        <div className="relative mt-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiLock className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full pl-10 pr-10 py-2 bg-gray-100 rounded border border-gray-200 text-sm text-gray-900 placeholder-gray-500"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <FiEye className="h-4 w-4 text-gray-400" />
          </div>
        </div>
        {/* Confirm Password */}
        <label className="block text-sm font-bold text-gray-700 mb-1 mt-3">
          Confirm Password
        </label>
        <div className="relative mt-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiLock className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            className="w-full pl-10 pr-10 py-2 bg-gray-100 rounded border border-gray-200 text-sm text-gray-900 placeholder-gray-500"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <FiEye className="h-4 w-4 text-gray-400" />
          </div>
        </div>
        {/* Role */}
        <label className="block text-sm font-bold text-gray-700 mb-1 mt-3">
          Role
        </label>
        <div className="relative mt-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiUserCheck className="h-4 w-4 text-gray-400" />
          </div>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full pl-10 pr-8 py-2 bg-gray-100 rounded border border-gray-200 text-sm text-gray-900 appearance-none"
          >
            <option value="Admin">Admin</option>
            <option value="User">User</option>
            <option value="Guest">Guest</option>
          </select>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <FiChevronDown className="h-4 w-4 text-gray-400" />
          </div>
        </div>
        {/* Terms & Conditions Checkbox */}
        <label className="mt-3 flex items-center text-sm text-gray-700"></label>
        <input
          type="checkbox"
          name="agreedToTerms"
          checked={formData.agreedToTerms}
          onChange={handleChange}
          className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        I agree to Terms & Conditions
        {/* Submit Button - Darker Blue */}
        <button
          type="submit"
          disabled={!formData.agreedToTerms}
          className="mt-5 w-full py-2 bg-blue-800 hover:bg-blue-900 text-white rounded text-sm font-medium disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          Create Admin Account
        </button>
        {/* OR Sign Up With Separator */}
        <div className="flex items-center my-4 text-xs text-gray-500">
          <hr className="flex-grow border-t border-gray-300" />
          <span className="mx-2 uppercase">or sign up with</span>
          <hr className="flex-grow border-t border-gray-300" />
        </div>
        {/* Google Sign Up Button */}
        <button
          type="button"
          className="w-full border rounded p-2 flex items-center justify-center text-sm text-gray-700 hover:bg-gray-50"
        >
          <FcGoogle className="w-5 h-5 mr-2" />
          Google
        </button>
        {/* Login Link */}
        <p className="mt-3 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <a
            href="#"
            className="text-blue-700 hover:text-blue-800"
            onClick={handleSignInClick}
          >
            Login here
          </a>
        </p>
      </form>
    </div>
  );
};

export default SignUpPage;
