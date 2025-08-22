// src/pages/Login.jsx
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [otpVisible, setOtpVisible] = useState(false);

  return (
    <div className="flex h-screen bg-[#f8f5f0]">
      {/* Left Section */}
      <div className="w-1/2 flex items-center justify-center">
        <div className="relative">
          <img
            src="/assets/chairImg.png" // replace with your blue chair image
            alt="chair"
            className="w-64 mx-auto"
          />

          {/* Icons floating */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 flex gap-4">
            <div className="bg-orange-400 p-3 rounded-full shadow-md">
              <img src="/assets/icon1.png" alt="icon" className="w-6 h-6" />
            </div>
            <div className="bg-orange-400 p-3 rounded-full shadow-md">
              <img src="/assets/icon2.png" alt="icon" className="w-6 h-6" />
            </div>
            <div className="bg-orange-400 p-3 rounded-full shadow-md">
              <img src="/assets/icon3.png" alt="icon" className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-1/2 flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-lg p-8 w-[350px]">
          {/* Logo */}
          <h1 className="text-2xl font-bold text-red-500 text-center mb-6">
            interio <span className="text-sm text-gray-600">by Godrej</span>
          </h1>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-600 text-sm mb-1">Email ID</label>
            <div className="flex">
              <input
                type="email"
                placeholder="abcd@xyz.com"
                className="flex-1 px-3 py-2 border rounded-l-md focus:outline-none focus:ring-1 focus:ring-red-400"
              />
              <button className="bg-red-500 text-white px-4 rounded-r-md">
                Get OTP
              </button>
            </div>
          </div>

          {/* OTP */}
          <div className="mb-4 relative">
            <label className="block text-gray-600 text-sm mb-1">OTP</label>
            <input
              type={otpVisible ? "text" : "password"}
              placeholder="------"
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-red-400"
            />
            <button
              type="button"
              className="absolute right-2 top-9 text-gray-400"
              onClick={() => setOtpVisible(!otpVisible)}
            >
              {otpVisible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Verify Button */}
          <button className="w-full bg-red-500 text-white py-2 rounded-md font-medium hover:bg-red-600 transition">
            Verify
          </button>

          {/* Footer */}
          <p className="text-sm text-gray-600 text-center mt-4">
            Do not have an account?{" "}
            <span className="text-red-500 font-semibold cursor-pointer">
              Sign Up
            </span>
          </p>
          <p className="text-xs text-gray-400 text-center mt-2">
            By continuing you are agreeing to{" "}
            <span className="underline">Terms & Condition</span> |{" "}
            <span className="underline">Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
}
