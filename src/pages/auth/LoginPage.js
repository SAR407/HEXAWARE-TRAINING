import { useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";  // ✅ add this

export default function LoginPage() {
  const { setUser } = useAuth();
  const [form, setForm] = useState({ Username: "", Password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate(); // ✅ create navigate hook

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5244/api/Authentication/Login",
        form,
        { headers: { "Content-Type": "application/json" } }
      );

      // ✅ save token + user info
      localStorage.setItem("token", res.data.token);
      setUser({
        username: res.data.username,
        roleId: res.data.roleId,
      });

      setError("");

      // ✅ redirect to dashboard
      navigate("/dashboard");

    } catch (err) {
      console.log("Error:", err.response?.data);
      setError(
        err.response?.data?.errorMessage || "Invalid username or password"
      );
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-96"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        {error && <p className="text-red-500">{error}</p>}

        <input
          type="text"
          name="Username"
          placeholder="Username"
          value={form.Username}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded"
          required
        />

        <input
          type="password"
          name="Password"
          placeholder="Password"
          value={form.Password}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Login
        </button>
      </form>
    </div>
  );
}
