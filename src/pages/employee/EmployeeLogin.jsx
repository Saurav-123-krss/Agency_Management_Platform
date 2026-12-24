import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EmployeeLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "amit@gmail.com" && password === "employee123") {
      localStorage.setItem("isEmployeeLoggedIn", "true");
      localStorage.setItem("employeeName", "Amit Kumar");

      navigate("/employee/dashboard");
    } else {
      setError("Invalid email or password!");
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF2E1] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-black text-center">
          Employee Login
        </h1>

        <p className="text-gray-500 text-center mt-2">
          Welcome back! Login to manage your projects.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="block text-black mb-2">Email Address</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-black"
              required
            />
          </div>

          <div>
            <label className="block text-black mb-2">Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-black"
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#151613] text-white p-3 rounded-lg hover:bg-gray-800 transition"
          >
            Login as Employee
          </button>
        </form>
      </div>
    </div>
  );
}
