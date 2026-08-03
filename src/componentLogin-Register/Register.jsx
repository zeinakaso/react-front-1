import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Moon,
  Sun,
  HeartPulse,
  ArrowLeft,
  Home,
} from "lucide-react";

export default function Register() {
  const [dark, setDark] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-black overflow-hidden">

      {/* BACKGROUND BLOBS */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-[-120px] right-[-120px] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl" />

      {/* HOME BUTTON */}
<button
        onClick={() => navigate("/")}
        className="
          fixed top-5 left-5 z-50
          w-12 h-12 rounded-2xl
          bg-white/70 backdrop-blur-xl
          border border-white/40
          shadow-xl
          flex items-center justify-center
          hover:scale-110
          hover:bg-white
          transition-all duration-300
        "
      >
        <ArrowLeft size={18} className="text-sky-600" />
      </button>


      {/* CARD */}
      <div className="relative z-10 w-full max-w-md mx-4">

        <div className="
          bg-white/90 dark:bg-gray-800/90
          backdrop-blur-2xl
          border border-white/30 dark:border-gray-700
          rounded-3xl
          shadow-2xl
          p-8
        ">

          {/* DARK MODE */}
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setDark(!dark)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-gray-700 transition"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* LOGO */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <HeartPulse size={34} className="text-blue-600 animate-pulse" />
            <h1 className="text-2xl font-bold dark:text-white">
              Care<span className="text-blue-600">Track</span>
            </h1>
          </div>

          <h2 className="text-xl font-semibold text-center dark:text-white">
            Create Account
          </h2>

          <p className="text-sm text-center text-gray-500 dark:text-gray-400 mb-6">
            Join us to manage your health easily
          </p>

          {/* NAME */}
          <div className="relative mb-4">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Full name"
              className="
                w-full pl-10 pr-3 py-3
                rounded-xl
                border border-slate-200 dark:border-gray-700
                bg-white dark:bg-gray-900
                dark:text-white
                outline-none
                focus:ring-2 focus:ring-blue-500
              "
            />
          </div>

          {/* EMAIL */}
          <div className="relative mb-4">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="email"
              placeholder="Email address"
              className="
                w-full pl-10 pr-3 py-3
                rounded-xl
                border border-slate-200 dark:border-gray-700
                bg-white dark:bg-gray-900
                dark:text-white
                outline-none
                focus:ring-2 focus:ring-blue-500
              "
            />
          </div>

          {/* PASSWORD */}
          <div className="relative mb-4">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="
                w-full pl-10 pr-10 py-3
                rounded-xl
                border border-slate-200 dark:border-gray-700
                bg-white dark:bg-gray-900
                dark:text-white
                outline-none
                focus:ring-2 focus:ring-blue-500
              "
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="relative mb-6">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm password"
              className="
                w-full pl-10 pr-10 py-3
                rounded-xl
                border border-slate-200 dark:border-gray-700
                bg-white dark:bg-gray-900
                dark:text-white
                outline-none
                focus:ring-2 focus:ring-blue-500
              "
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* BUTTON */}
          <button
            onClick={() => navigate("/")}
            className="
              w-full
              py-3
              rounded-xl
              bg-gradient-to-r from-cyan-500 to-blue-600
              text-white
              font-semibold
              shadow-lg
              hover:scale-[1.02]
              transition
            "
          >
            Create Account
          </button>

          {/* LOGIN */}
         <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
  Already have an account?

  <span
    onClick={() => navigate("/login")}
    className="
      ml-1
      text-blue-600 dark:text-cyan-400
      font-medium
      cursor-pointer

      relative
      inline-block

      after:content-['']
      after:absolute
      after:left-0
      after:-bottom-0.5
      after:w-0
      after:h-[1.5px]
      after:bg-blue-500

      hover:after:w-full
      after:transition-all after:duration-300
    "
  >
    Sign in
  </span>
</p>

        </div>
      </div>
    </div>
  );
}