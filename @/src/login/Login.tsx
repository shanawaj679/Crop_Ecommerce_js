
import { useState } from "react";
import { motion } from "framer-motion";

function Login() {

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 flex items-center justify-center p-5">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 md:p-10"
      >


        <div className="text-center mb-9">

          <h1 className="text-3xl font-bold text-green-800">
            Welcome Back!
          </h1>

          <p className="text-gray-500 mt-2">
            Login to your Soil2Sell account.
          </p>

        </div>


        <form className="space-y-6">

      
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />
          </div>

      
          <div>

            <div className="flex items-center justify-between mb-2">

              <label className="text-sm font-semibold text-gray-700">
                Password
              </label>

              <a
                href="/forgot-password"
                className="text-sm font-semibold text-green-700 hover:text-green-900 hover:underline transition"
              >
                Forgot Password?
              </a>

            </div>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                required
                className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 pr-16 text-gray-800 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-green-700 hover:text-green-900"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

          </div>

          

        
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full rounded-xl bg-green-700 py-3.5 text-white font-bold text-lg shadow-lg shadow-green-700/20 hover:bg-green-800 transition"
          >
            Login
          </motion.button>

        </form>

  
        <p className="text-center text-sm text-gray-500 mt-8">

          Don't have an account?

          <a
            href="/register"
            className="text-green-700 font-semibold ml-1 hover:underline"
          >
            Create Account
          </a>

        </p>

      </motion.div>

    </div>
  );
}

export default Login;
