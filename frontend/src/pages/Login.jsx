
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { loginStudent } from "../services/StudentApi";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    console.log("Login form submitted");

    try {
      const response = await loginStudent({ email, password });

      console.log("Login response:", response);

      if (response.success) {
        onLogin();
        alert(response.message || "Login successful!");
        navigate("/", { replace: true });
      } else {
        alert(response.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 sm:p-10 border border-white/15"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Student Login
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Welcome back! Sign in to continue.
          </p>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50/70 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition"
          />
        </div>

        <div className="mb-7">
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 text-sm text-slate-900 bg-slate-50/70 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 transition"
          />
        </div>

        <Button type="submit" className="w-full h-12 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20 cursor-pointer">
          Login
        </Button>

        <div className="text-center mt-6">
          <p className="text-sm text-slate-500 mb-3">
            Don't have an account?
          </p>
          <Link
            to="/register"
            className="block w-full py-2.5 rounded-xl border border-indigo-200 bg-indigo-50/50 text-indigo-700 text-sm font-semibold hover:bg-indigo-50 hover:border-indigo-300 transition"
          >
            Register Now
          </Link>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Student Management System
        </p>
      </form>
    </div>
  );
}

export default Login;
