/*import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [formData, setFormData] = useState({
    registerno: "",
    pass: "",
  });

  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    // Frontend validation
    if (!formData.registerno || !formData.pass) {
      setMessage("⚠️ Please enter all fields");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8060/api/admin/login", // backend URL
        {
          registerno: formData.registerno,
          pass: formData.pass,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true, // if your backend uses cookies
        }
      );

      console.log("Server response:", response.data);

      if (response.data.token) {
        // Save JWT token for future requests
        localStorage.setItem("adminToken", response.data.token);
        setMessage("✅ Login Successful!");
        setFormData({ registerno: "", pass: "" });
      } else {
        setMessage("⚠️ " + (response.data.message || "Login failed"));
      }
    } catch (err) {
      console.error("Axios error:", err);

      if (!err.response) {
        setMessage(
          "❌ Cannot reach server. Make sure backend is running and CORS is enabled."
        );
      } else if (err.response.status === 404) {
        setMessage("❌ Endpoint not found. Check backend route URL.");
      } else if (err.response.status === 400) {
        setMessage("❌ " + (err.response.data.message || "Bad request"));
      } else {
        setMessage("❌ " + (err.response.data?.message || err.message));
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-white text-center">
          Admin Login
        </h2>

        {message && (
          <p
            className={`text-center mb-4 ${
              message.startsWith("✅")
                ? "text-green-400"
                : message.startsWith("❌")
                ? "text-red-400"
                : "text-yellow-400"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="registerno"
            value={formData.registerno}
            onChange={handleChange}
            placeholder="Enter Registration No"
            className="w-full mb-4 px-3 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />

          <input
            type="password"
            name="pass"
            value={formData.pass}
            onChange={handleChange}
            placeholder="Enter Password"
            className="w-full mb-6 px-3 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-md transition duration-200"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}*/
/*import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [formData, setFormData] = useState({
    registerno: "",
    pass: "",
  });

  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!formData.registerno || !formData.pass) {
      setMessage("⚠️ Please enter all fields");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8060/api/admin/login",
        {
          registerno: formData.registerno,
          pass: formData.pass,
        },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (response.data.token) {
        localStorage.setItem("adminToken", response.data.token);
        setMessage("✅ Login Successful!");
         navigate("/dashboard");
        setFormData({ registerno: "", pass: "" });
      } else {
        setMessage("⚠️ " + (response.data.message || "Login failed"));
      }
    } catch (err) {
      if (!err.response) {
        setMessage(
          "❌ Cannot reach server. Make sure backend is running and CORS is enabled."
        );
      } else if (err.response.status === 404) {
        setMessage("❌ Endpoint not found. Check backend route URL.");
      } else {
        setMessage("❌ " + (err.response.data?.message || err.message));
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-900 to-gray-800">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-white text-center tracking-wide">
          Admin Login
        </h2>

        {message && (
          <p
            className={`text-center mb-6 font-semibold ${
              message.startsWith("✅")
                ? "text-green-400"
                : message.startsWith("❌")
                ? "text-red-400"
                : "text-yellow-400"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="registerno"
            value={formData.registerno}
            onChange={handleChange}
            placeholder="Enter Registration No"
            className="w-full px-4 py-3 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition duration-200"
            required
          />

          <input
            type="password"
            name="pass"
            value={formData.pass}
            onChange={handleChange}
            placeholder="Enter Password"
            className="w-full px-4 py-3 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition duration-200"
            required
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-md hover:shadow-lg"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center text-gray-400 text-sm">
          Don’t have an account?{" "}
          <a href="/register" className="text-red-500 hover:text-red-600 font-medium">
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
}
*/

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ registerno: "", pass: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!formData.registerno || !formData.pass) {
      setMessage("⚠️ Please enter all fields");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8060/api/admin/login",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.token) {
        localStorage.setItem("adminToken", response.data.token);
        setMessage("✅ Login Successful!");
        navigate("/dashboard"); // redirect after successful login
      } else {
        setMessage("⚠️ " + (response.data.message || "Login failed"));
      }
    } catch (err) {
      if (!err.response) {
        setMessage(
          "❌ Cannot reach server. Make sure backend is running and CORS is enabled."
        );
      } else {
        setMessage("❌ " + (err.response.data?.message || err.message));
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-900 to-gray-800">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-white text-center">
          Admin Login
        </h2>
        {message && (
          <p className={`text-center mb-6 font-semibold ${message.startsWith("✅") ? "text-green-400" : message.startsWith("❌") ? "text-red-400" : "text-yellow-400"}`}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            name="registerno"
            value={formData.registerno}
            onChange={handleChange}
            placeholder="Enter Registration No"
            className="w-full px-4 py-3 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition duration-200"
            required
          />

          <input
            type="password"
            name="pass"
            value={formData.pass}
            onChange={handleChange}
            placeholder="Enter Password"
            className="w-full px-4 py-3 rounded-xl bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition duration-200"
            required
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-md hover:shadow-lg"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
