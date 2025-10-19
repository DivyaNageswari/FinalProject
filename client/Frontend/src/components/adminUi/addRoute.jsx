/*import { useState } from "react";
import axios from "axios";

export default function AddRoute() {
  const [routename, setRoutename] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("adminToken");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!routename) {
      setMessage("⚠️ Please enter route name");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8060/api/admin/addRoute",
        { routename },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.status) {
        setMessage("✅ Route added successfully!");
        setRoutename("");
      } else {
        setMessage("⚠️ " + (response.data.message || "Failed to add route"));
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
          Add Route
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
            value={routename}
            onChange={(e) => setRoutename(e.target.value)}
            placeholder="Route Name"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-md transition duration-200"
          >
            Add Route
          </button>
        </form>
      </div>
    </div>
  );
}
*/
import { useState } from "react";
import axios from "axios";

export default function AddRoute() {
  const [routename, setRoutename] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("adminToken");
    if (!token) {
      setMessage("❌ Admin not logged in!");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8060/api/admin/addRoute",
        { routename },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: token, // just the token, as backend expects
          },
        }
      );

      if (response.data.status) {
        setMessage("✅ Route added successfully!");
        setRoutename("");
      } else {
        setMessage("⚠️ " + (response.data.message || "Failed to add route"));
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
    <div className="p-6 max-w-md mx-auto bg-gray-800 rounded-xl shadow-lg mt-10">
      <h2 className="text-2xl font-bold text-white mb-4 text-center">Add Route</h2>

      {message && (
        <p className={`mb-4 text-center ${message.startsWith("✅") ? "text-green-400" : "text-red-400"}`}>
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Route Name"
          value={routename}
          onChange={(e) => setRoutename(e.target.value)}
          className="w-full px-4 py-2 mb-4 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
          required
        />
        <button className="w-full bg-red-600 py-2 rounded-md text-white font-semibold hover:bg-red-700">
          Add Route
        </button>
      </form>
    </div>
  );
}
