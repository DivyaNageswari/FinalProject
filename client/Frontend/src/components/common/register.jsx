/*import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [formData, setFormData] = useState({
    registerno: "",
    pass: "",
    confirmPass: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!formData.registerno || !formData.pass || !formData.confirmPass) {
      setMessage("⚠️ Please enter all fields");
      return;
    }
    if (formData.pass !== formData.confirmPass) {
      setMessage("❌ Passwords do not match");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8060/admin/api/register", formData, {
        headers: { "Content-Type": "application/json" },
      });

      if (response.data.status) {
        setMessage("✅ Registration Successful!");
        setFormData({ registerno: "", pass: "", confirmPass: "" });
      } else {
        setMessage("⚠️ " + (response.data.message || "Registration failed"));
      }
    } catch (err) {
      if (!err.response)
        setMessage("❌ Cannot reach server. Make sure backend is running and CORS is enabled.");
      else setMessage("❌ " + (err.response.data?.message || err.message));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-900 to-gray-800 px-4">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">Admin Register</h2>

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

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <input
              type="text"
              name="registerno"
              value={formData.registerno}
              onChange={handleChange}
              placeholder="Enter Registration No"
              className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
              required
            />
          </div>
          <div>
            <input
              type="password"
              name="pass"
              value={formData.pass}
              onChange={handleChange}
              placeholder="Enter Password"
              className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
              required
            />
          </div>
          <div>
            <input
              type="password"
              name="confirmPass"
              value={formData.confirmPass}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-md transition duration-200"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
*/
import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    registerno: "",
    pass: "",
    confirmPass: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    // Basic validation
    if (!formData.name || !formData.registerno || !formData.pass || !formData.confirmPass) {
      setMessage("⚠️ Please enter all fields");
      return;
    }

    if (formData.pass !== formData.confirmPass) {
      setMessage("❌ Passwords do not match");
      return;
    }

    try {
      // Automatically set role as student
      const payload = {
        name: formData.name,
        registerno: formData.registerno,
        pass: formData.pass,
        role: "student",
      };

      const response = await axios.post(
        "http://localhost:8060/api/user/register", // student registration endpoint
        payload,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.data.status) {
        setMessage("✅ Registration Successful! You can now login.");
        setFormData({ name: "", registerno: "", pass: "", confirmPass: "" });
      } else {
        setMessage("⚠️ " + (response.data.message || "Registration failed"));
      }
    } catch (err) {
      if (!err.response) {
        setMessage("❌ Cannot reach server. Make sure backend is running and CORS is enabled.");
      } else {
        setMessage("❌ " + (err.response.data?.message || err.message));
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-900 to-gray-800 px-4">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          Student Register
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
          <input
            type="text"
            name="registerno"
            value={formData.registerno}
            onChange={handleChange}
            placeholder="Registration Number"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
          <input
            type="password"
            name="pass"
            value={formData.pass}
            onChange={handleChange}
            placeholder="Password"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
          />
          <input
            type="password"
            name="confirmPass"
            value={formData.confirmPass}
            onChange={handleChange}
            placeholder="Confirm Password"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-md transition duration-200"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
