import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import AddMedicine from "./Pages/AddMedicine";
import Medicines from "./Pages/Medicines";
import Reminders from "./Pages/Reminders";
import Profile from "./Pages/Profile";
import ViewMedicines from "./Pages/ViewMedicines";
import { getAllMedicineAPI } from "./Services/allAPI";
import { syncReminderSchedule } from "./Services/reminderService";

import "./App.css";


function App() {
  useEffect(() => {
    getAllMedicineAPI().then((response) => {
      if (response.status === 200) syncReminderSchedule(response.data);
    }).catch(() => {});
  }, []);

  return (
    <Routes>

      <Route path="/" element={<Login />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/add-medicine" element={<AddMedicine />} />

      <Route path="/medicines" element={<Medicines />} />

      <Route path="/reminders" element={<Reminders />} />

      <Route path="/profile" element={<Profile />} />

      <Route path="/view/:id" element={<ViewMedicines />} />

    </Routes>
  );
}

export default App