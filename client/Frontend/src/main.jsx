/*import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./main.css";

// Import your pages/components
import Login from "./components/common/login.jsx";
import Register from "./components/common/register.jsx";
import Header from "./components/common/header.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
*/
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/common/login";
import AdminDashboard from "./components/adminUi/addDashboard.jsx";
import AddStudent from "./components/adminUi/addStudents.jsx";
import AddBus from "./components/adminUi/addBus.jsx";
import AddRoute from "./components/adminUi/addRoute.jsx";
import AddStop from "./components/adminUi/addStop.jsx";
import Register from "./components/common/register.jsx";
import Header from "./components/common/header.jsx";
import "./main.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
     <Header />
      <Routes>
        <Route path="/" element={<Login />} />
         <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/add-student" element={<AddStudent />} />
        <Route path="/add-bus" element={<AddBus />} />
        <Route path="/add-route" element={<AddRoute />} />
        <Route path="/add-stop" element={<AddStop />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
