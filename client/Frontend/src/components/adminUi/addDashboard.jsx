import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-xl">
        <Link
          to="/add-student"
          className="bg-red-600 hover:bg-red-700 text-white py-4 px-6 rounded-lg text-center font-semibold transition duration-200"
        >
          Add Student
        </Link>

        <Link
          to="/add-route"
          className="bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-lg text-center font-semibold transition duration-200"
        >
          Add Route
        </Link>

        <Link
          to="/add-stop"
          className="bg-green-600 hover:bg-green-700 text-white py-4 px-6 rounded-lg text-center font-semibold transition duration-200"
        >
          Add Stop
        </Link>

        <Link
          to="/add-bus"
          className="bg-yellow-600 hover:bg-yellow-700 text-white py-4 px-6 rounded-lg text-center font-semibold transition duration-200"
        >
          Add Bus
        </Link>
      </div>
    </div>
  );
}