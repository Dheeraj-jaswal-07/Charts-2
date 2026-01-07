import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  // Email Regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Strong password regex
  const strongPasswordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

  const handleChange = (e: any) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" }); // clear error on typing
  };

  const validateForm = () => {
    let isValid = true;
    let newErrors = { email: "", password: "" };

    // Email Validation
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Enter a valid email address";
      isValid = false;
    }

    // Password Validation
    if (!form.password.trim()) {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (!strongPasswordRegex.test(form.password)) {
      newErrors.password =
        "Password must be at least 8 characters, include uppercase, lowercase, number, and special character";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (!validateForm()) return;

    localStorage.setItem(
      "user",
      JSON.stringify({ email: form.email, isLoggedIn: true })
    );

    toast.success("Login Successful 🎉");
    navigate("/home");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-700 via-indigo-600 to-purple-500 px-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-8 sm:p-10">
        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back 👋</h1>
          <p className="text-sm text-gray-500 mt-1">
            Sign in to continue to your dashboard
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* EMAIL */}
          <div>
            <label className="text-sm text-gray-600">Email address</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              className={`mt-1 w-full px-4 py-2.5 border rounded-xl outline-none
                ${errors.email ? "border-red-500" : "border-gray-200"}
                focus:ring-2 focus:ring-purple-500`}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-1">{errors.email}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm text-gray-600">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                className={`mt-1 w-full px-4 py-2.5 border rounded-xl outline-none
        ${errors.password ? "border-red-500" : "border-gray-200"}
        focus:ring-2 focus:ring-purple-500`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3 text-xs text-purple-600 font-medium"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password}</p>
            )}
            <p className="text-xs text-gray-400 mt-1">
              Must be at least 8 characters, include uppercase, lowercase,
              number & special character.
            </p>
          </div>

          {/* OPTIONS */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" className="accent-purple-600" />
              Remember me
            </label>
            <span className="text-purple-600 cursor-pointer hover:underline">
              Forgot password?
            </span>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-linear-to-r from-purple-600 to-indigo-600 hover:opacity-90 text-white py-3 rounded-xl font-semibold transition"
          >
            Login
          </button>
        </form>

        {/* FOOTER */}
        <p className="text-sm text-center text-gray-500 mt-6">
          Don’t have an account?{" "}
          <span className="text-purple-600 font-medium cursor-pointer hover:underline">
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
