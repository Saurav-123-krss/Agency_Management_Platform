import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

export default function ClientLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      // Send email and password to FastAPI
      const response = await API.post("/clients/login", {
        email: email,
        password: password,
      });

      // Get the response from FastAPI
      const data = response.data;

      // Store authentication details
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("user_id", data.user_id);
      localStorage.setItem("user_role", data.role);

      // Keep this key for existing frontend login checks
      localStorage.setItem("isClientLoggedIn", "true");

      // Open client dashboard
      navigate("/client/dashboard");
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid email or password!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF2E1] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-black text-center">
          Client Login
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
            disabled={loading}
            className="w-full bg-[#151613] text-white p-3 rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login as Client"}
          </button>
        </form>
      </div>
    </div>
  );
}
