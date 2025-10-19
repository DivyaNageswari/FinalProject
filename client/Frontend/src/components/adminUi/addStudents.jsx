import { useState, useEffect } from "react";
import axios from "axios";

export default function AddStudent() {
  const [formData, setFormData] = useState({
    name: "",
    registerno: "",
    course: "",
    fathername: "",
    phone: "",
    busId: "",
    stopName: "",
    fee: "",
  });

  const [buses, setBuses] = useState([]);
  const [stops, setStops] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch buses for dropdown
  useEffect(() => {
    axios
      .get("http://localhost:8060/api/admin/allBuses")
      .then((res) => setBuses(res.data.data))
      .catch((err) => console.error(err));
  }, []);

  // Fetch stops for dropdown (optional: could filter by bus later)
  useEffect(() => {
    axios
      .get("http://localhost:8060/api/admin/allStops")
      .then((res) => setStops(res.data.data))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const requiredFields = [
      "name",
      "registerno",
      "course",
      "fathername",
      "phone",
      "busId",
      "stopName",
      "fee",
    ];

    for (let field of requiredFields) {
      if (!formData[field]) {
        setMessage("⚠️ Please fill all fields");
        return;
      }
    }

    try {
      const response = await axios.post(
        "http://localhost:8060/api/student/addStudents",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.status) {
        setMessage("✅ Student registered successfully!");
        setFormData({
          name: "",
          registerno: "",
          course: "",
          fathername: "",
          phone: "",
          busId: "",
          stopName: "",
          fee: "",
        });
      } else {
        setMessage("⚠️ " + (response.data.message || "Registration failed"));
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
          Student Registration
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
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />
          <input
            type="text"
            name="registerno"
            value={formData.registerno}
            onChange={handleChange}
            placeholder="Registration Number"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />
          <input
            type="text"
            name="course"
            value={formData.course}
            onChange={handleChange}
            placeholder="Course"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />
          <input
            type="text"
            name="fathername"
            value={formData.fathername}
            onChange={handleChange}
            placeholder="Father Name"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          />

          {/* Bus dropdown */}
          <select
            name="busId"
            value={formData.busId}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          >
            <option value="">Select Bus</option>
            {buses.map((bus) => (
              <option key={bus.id} value={bus.id}>
                {bus.busId} - {bus.routename}
              </option>
            ))}
          </select>

          {/* Stop dropdown */}
          <select
            name="stopName"
            value={formData.stopName}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
            required
          >
            <option value="">Select Stop</option>
            {stops.map((stop) => (
              <option key={stop.id} value={stop.stop}>
                {stop.stop}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="fee"
            value={formData.fee}
            onChange={handleChange}
            placeholder="Fee"
            className="w-full px-4 py-2 rounded-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-600"
            required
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
