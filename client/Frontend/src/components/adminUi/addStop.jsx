import { useState, useEffect } from "react";
import axios from "axios";

export default function AddStop() {
  const [formData, setFormData] = useState({
    stop: "",
    sequence: "",
    routename: "",
  });
  const [routes, setRoutes] = useState([]);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    if (!token) return;

    // Fetch all routes for dropdown
    axios
      .get("http://localhost:8060/api/admin/allRoutes", {
        headers: { Authorization: token }, // <-- send token directly
      })
      .then((res) => setRoutes(res.data.data))
      .catch((err) => console.error(err));
  }, [token]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!formData.stop || !formData.sequence || !formData.routename) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8060/api/admin/addStop",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: token, // <-- send token directly
          },
        }
      );

      if (response.data.status) {
        setMessage("✅ Stop added successfully!");
        setFormData({ stop: "", sequence: "", routename: "" });
      } else {
        setMessage("⚠️ " + (response.data.message || "Failed to add stop"));
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          Add Stop
        </h2>

        {message && (
          <p
            className={`text-center mb-4 ${
              message.startsWith("✅") ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="stop"
            value={formData.stop}
            onChange={handleChange}
            placeholder="Stop Name"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />
          <input
            type="number"
            name="sequence"
            value={formData.sequence}
            onChange={handleChange}
            placeholder="Sequence Number"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />
          <select
            name="routename"
            value={formData.routename}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          >
            <option value="">Select Route</option>
            {routes.map((route) => (
              <option key={route.id} value={route.routename}>
                {route.routename}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-md transition duration-200"
          >
            Add Stop
          </button>
        </form>
      </div>
    </div>
  );
}
