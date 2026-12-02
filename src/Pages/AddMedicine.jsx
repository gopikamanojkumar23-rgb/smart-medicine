import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import Header from "../Components/Header";
import { FaPills, FaSave } from "react-icons/fa";
import { addMedicineAPI } from "../Services/allAPI";
import { requestNotificationPermission } from "../Services/reminderService";

function AddMedicine() {
  const navigate = useNavigate();
  const [repeatMonth, setRepeatMonth] = useState(false);
  const [medicine, setMedicine] = useState({
    name: "",
    dosage: "",
    frequency: "Once Daily",
    date: "",
    time: "",
    notes: ""
  });
  const handleChange = (e) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value
    });

  };
const addMedicine = async (e) => {
  e.preventDefault();
  if (
    !medicine.name ||
    !medicine.dosage ||
    !medicine.date ||
    !medicine.time
  ) {
    alert("Please fill all required fields");
    return;
  }
  await requestNotificationPermission();
  const dates = [];
  const start = new Date(`${medicine.date}T00:00:00`);
  const days = repeatMonth ? 30 : 1;
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    dates.push(d.toISOString().split("T")[0]);
  }
  const responses = await Promise.all(
    dates.map((date) => addMedicineAPI({ ...medicine, date, taken: false }))
  );
  const ok = responses.every((response) => response.status === 201);
  if (ok) {
    alert(repeatMonth ? "Medicine reminders added for 30 days" : "Medicine reminder added successfully");
    navigate("/medicines");
  } else {
    alert("Failed to add medicine");
  }
};

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="form-page">
          <div className="page-title">
            <div>
              <h1>Add Medicine</h1>
              <p>Create a new medicine reminder.</p>
            </div>
          </div>

          <form className="medicine-form" onSubmit={addMedicine}>
            <div className="form-icon">
              <FaPills />
            </div>
            <div className="form-group">
              <label>Medicine Name *</label>
              <input type="text" name="name" placeholder="" value={medicine.name} onChange={handleChange}/>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Dosage *</label>
                <input type="text" name="dosage" placeholder="" value={medicine.dosage} onChange={handleChange}/>
              </div>

              <div className="form-group">
                <label>Frequency</label>
                <select name="frequency" value={medicine.frequency} onChange={handleChange}>
                  <option>Once Daily</option>
                  <option>Twice Daily</option>
                  <option>Three Times Daily</option>
                  <option>Weekly</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date *</label>
                <input type="date" name="date" value={medicine.date} onChange={handleChange}/>
              </div>

              <div className="form-group">
                <label>Reminder Time *</label>
                <input type="time" name="time" value={medicine.time} onChange={handleChange}/>
              </div>
            </div>

            <div className="form-group">
              <label style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <input type="checkbox" checked={repeatMonth} onChange={(e) => setRepeatMonth(e.target.checked)} />
                Set reminder for 30 days (daily)
              </label>
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea name="notes" placeholder="Additional instructions..." value={medicine.notes} onChange={handleChange}/>
            </div>

            <button className="save-btn">
              <FaSave />
              Save Medicine
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddMedicine