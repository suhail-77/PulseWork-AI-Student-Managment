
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-gray-900 to-slate-800 p-6">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border border-gray-200"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-900">
            Student Login
          </h2>
          <p className="text-gray-500 mt-2">
            Welcome back! Sign in to continue.
          </p>
        </div>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="mb-7">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <Button type="submit" className="w-full py-6 rounded-xl text-base font-bold bg-blue-600 hover:bg-blue-700">
          Login
        </Button>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-500 mb-3">
            Don't have an account?
          </p>
          <Link
            to="/register"
            className="block w-full py-3 rounded-xl border-2 border-blue-600 text-blue-600 font-bold hover:bg-blue-50"
          >
            Register Now
          </Link>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Student Management System
        </p>
      </form>
    </div>
  );
}

export default Login;
