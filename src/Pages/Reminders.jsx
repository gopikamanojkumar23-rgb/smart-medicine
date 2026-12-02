import React, { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import Header from "../Components/Header";
import {FaBell,FaClock,FaCalendar,FaEdit,FaTrash,FaPills} from "react-icons/fa";

function Reminders() {

  const [reminders, setReminders] = useState([]);
  const [editingMedicine, setEditingMedicine] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDosage, setEditDosage] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editTime, setEditTime] = useState("");

  // GET ALL MEDICINES
 
  const fetchMedicines = () => {

    fetch("http://localhost:3000/medicines").then((response) => response.json()).then((data) => {
      setReminders(data);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  };

  useEffect(() => {
    fetchMedicines();
  }, []);


 // TODAY DATE
const todayDate = new Date().toISOString().split("T")[0];

// TOMORROW DATE
const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);

const tomorrowDate = tomorrow.toISOString().split("T")[0];
  // FILTER MEDICINES
 
  const todayMedicines = reminders.filter((medicine) => medicine.date === todayDate);
  const tomorrowMedicines = reminders.filter((medicine) => medicine.date === tomorrowDate);
  const upcomingMedicines = reminders.filter((medicine) => medicine.date > tomorrowDate);

  // FORMAT TIME TO 12-HOUR FORMAT

const formatTime = (time) => {
  if (!time) return "";
  const [hours, minutes] = time.split(":");
  let hour = parseInt(hours);
  const ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12;
  if (hour === 0) {
    hour = 12;
  }
 return `${hour}:${minutes} ${ampm}`;
};

  // OPEN EDIT
  const handleEdit = (medicine) => {
    setEditingMedicine(medicine);
    setEditName(medicine.name || "");
    setEditDosage(medicine.dosage || "");
    setEditDate(medicine.date || "");
    setEditTime(medicine.time || "");
  };


  // UPDATE MEDICINE
  

  const handleUpdate = () => {
    const updatedMedicine = {
      ...editingMedicine,
      name: editName,
      dosage: editDosage,
      date: editDate,
      time: editTime
    };

    fetch(
      `http://localhost:3000/medicines/${editingMedicine.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedMedicine)
      }
    )
      .then((response) => response.json())
      .then((data) => {
        setReminders(reminders.map((medicine)=>medicine.id === data.id? data : medicine));
        setEditingMedicine(null);
      })
      .catch((error) => {
        console.log("Update error:", error);
      });
  };

  // DELETE MEDICINE
  
  const handleDelete = (id) => {
    fetch(`http://localhost:3000/medicines/${id}`, {
      method: "DELETE"
    })
      .then(() => {
        setReminders(reminders.filter((medicine) => medicine.id !== id));
      })
      .catch((error) => {
        console.log("Delete error:", error);
      });
  };

  // MEDICINE CARD

  const medicineCard = (medicine) => (
    <div className="reminder-card" key={medicine.id}>
      <div className="medicine-heading">
        <div className="medicine-icon">
          <FaPills />
        </div>
        <div>
          <h3>{medicine.name}</h3>
          <p>{medicine.dosage}</p>
        </div>
      </div>

      <div className="medicine-info">
        <div>
          <FaClock />
           {formatTime(medicine.time)}
        </div>
        <div>
          <FaCalendar />
          {medicine.date}
        </div>
      </div>
      <div className="reminder-active">
        <FaBell />
        Reminder Active
      </div>

      <div className="card-buttons">
        <button className="edit-btn" onClick={() => handleEdit(medicine)}>
          <FaEdit />
          Edit
        </button>

        <button className="delete-btn" onClick={() => handleDelete(medicine.id)}>
          <FaTrash />
          Delete
        </button>
      </div>
    </div>
  );


  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="page">

          {/*PAGE HEADER*/}

          <div className="page-title">
            <div>
              <h1>Medicine Reminders</h1>
              <p>Manage your medicine schedule easily.</p>
            </div>
          </div>

          {/*TODAY*/}

          <div className="schedule-section">
            <div className="schedule-title">
              <h2>Today</h2>
              <span>{todayMedicines.length} Medicines</span>
            </div>
            {todayMedicines.length === 0 ? (
              <div className="empty-box">
                <FaPills />
                <p>No medicines scheduled for today.</p>
              </div>
            ) : (
              <div className="medicine-grid">
                {todayMedicines.map((medicine) =>medicineCard(medicine))}
              </div>
            )}
          </div>

          {/*TOMORROW*/}
          <div className="schedule-section">
            <div className="schedule-title">
              <h2>Tomorrow</h2>
              <span>{tomorrowMedicines.length} Medicines</span>
            </div>
            {tomorrowMedicines.length === 0 ? (
              <div className="empty-box">
                <FaPills />
                <p>No medicines scheduled for tomorrow.</p>
              </div>
            ) : (
              <div className="medicine-grid">
                {tomorrowMedicines.map((medicine) =>medicineCard(medicine))}
              </div>
            )}
          </div>

          {/*UPCOMING*/}

          <div className="schedule-section">
            <div className="schedule-title">
              <h2>Upcoming</h2>
              <span>{upcomingMedicines.length} Medicines</span>
            </div>
            {upcomingMedicines.length === 0 ? (
              <div className="empty-box">
                <FaPills />
                <p>No upcoming medicines.</p>
              </div>
            ) : (
              <div className="medicine-grid">
                {upcomingMedicines.map((medicine) =>medicineCard(medicine))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/*EDIT MODAL*/}
      {editingMedicine && (
        <div className="edit-overlay">
          <div className="edit-modal">
            <div className="edit-title">
              <div>
                <h2>Edit Medicine</h2>
                <p>Change your reminder details</p>
              </div>
              <button onClick={() => setEditingMedicine(null)}>✕</button>
            </div>

            <label>Medicine Name</label>
            <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} placeholder="Medicine name"/>

            <label>Dosage</label>
            <input type="text" value={editDosage} onChange={(e) => setEditDosage(e.target.value)} placeholder="Dosage"/>

            <label>Date</label>
            <input type="date" value={editDate} onChange={(e) => setEditDate(e.target.value)}/>

            <label>Time</label>
            <input type="time" value={editTime} onChange={(e) => setEditTime(e.target.value)}/>

            <div className="edit-actions">
              <button className="cancel-btn" onClick={() => setEditingMedicine(null)}>Cancel</button>
              <button className="save-btn" onClick={handleUpdate}>Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default Reminders

