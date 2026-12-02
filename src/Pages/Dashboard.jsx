import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {FaPills,FaClock,FaCheckCircle,FaBell,FaPlus} from "react-icons/fa";
import Sidebar from "../Components/Sidebar";
import Header from "../Components/Header";
import{getAllMedicineAPI, markMedicineTakenAPI} from "../Services/allAPI";
import { requestNotificationPermission, showMedicineNotification, syncReminderSchedule } from "../Services/reminderService";


function Dashboard() {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [alertMedicine, setAlertMedicine] = useState(null);
  const allMedicinesRef = useRef([]);
 // GET MEDICINES
  useEffect(() => {
    getTodaysMedicines();
  }, []);

  useEffect(() => {
    requestNotificationPermission();
  }, []);

  useEffect(() => {
    syncReminderSchedule(allMedicinesRef.current.length ? allMedicinesRef.current : medicines);
  }, [medicines]);

  useEffect(() => {
  const checkMedicineTime = () => {
    const now = new Date();
    const todayDate = now.toISOString().split("T")[0];
    const currentTime =
      String(now.getHours()).padStart(2, "0") +
      ":" +
      String(now.getMinutes()).padStart(2, "0");

    const medicine = medicines.find((item) => {
      return item.date === todayDate && item.time === currentTime && !item.taken;
    });

    if (medicine) {
      setAlertMedicine(medicine);
      const key = `notified-${medicine.id}-${medicine.date}-${medicine.time}`;
      if (!sessionStorage.getItem(key)) {
        showMedicineNotification(medicine);
        sessionStorage.setItem(key, "1");
      }
    }
  };

  checkMedicineTime();

  const timer = setInterval(checkMedicineTime, 30000);

  return () => clearInterval(timer);
}, [medicines]);

  const getTodaysMedicines = async () => {
    const response = await getAllMedicineAPI();
    if (response.status === 200) {
      allMedicinesRef.current = response.data;
      const todayDate = new Date().toISOString().split("T")[0];
      const todaysMedicines = response.data.filter((medicine) => medicine.date === todayDate);
      setMedicines(todaysMedicines);
      syncReminderSchedule(response.data);
    }
  };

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

  // SEARCH MEDICINES
  const filteredMedicines = medicines.filter((medicine) => medicine.name.toLowerCase().includes(search.toLowerCase()));

  // MARK AS TAKEN
  const markTaken = async (medicine) => {

    const response = await markMedicineTakenAPI(medicine.id,!medicine.taken);
    if (response.status === 200) {
      getTodaysMedicines();
    }
  };


  // TAKEN COUNT
  const takenToday = medicines.filter((medicine) => medicine.taken).length;

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
     {/* HEADER */}
<Header search={search} setSearch={setSearch}/>

<div className="dashboard">

  {/* MEDICINE ALERT */}
  {alertMedicine && (
    <div className="medicine-alert">
      <FaBell />

      <div>
        <h3>Medicine Reminder 🔔</h3>

        <p>
          It's time to take <strong>{alertMedicine.name}</strong>
        </p>

        <span>
          Dosage: {alertMedicine.dosage}
        </span>
      </div>

      <button onClick={() => setAlertMedicine(null)}>
        OK
      </button>
    </div>
  )}


          {/* WELCOME */}

          <div className="welcome">
            <div>
              <h1>Good Morning 👋</h1>
              <p>Keep track of your medicines easily.</p>
            </div>
            <Link to="/add-medicine" className="add-btn">
             <FaPlus />
              Add Medicine
            </Link>
          </div>

          {/* STAT CARDS */}

          <div className="stats">
            {/* TOTAL MEDICINES */}
            <div className="stat-card">
              <div className="stat-icon">
                <FaPills />
              </div>
              <div>
                <h2>{medicines.length}</h2>
                <p>Today's Medicines</p>
              </div>
            </div>

            {/* TODAY'S DOSES */}

            <div className="stat-card">

              <div className="stat-icon">
                <FaClock />
              </div>
              <div>
                <h2>{medicines.length}</h2>
                <p>Today's Doses</p>
              </div>
            </div>

            {/* UPCOMING */}

            <div className="stat-card">
              <div className="stat-icon">
                <FaBell />
              </div>
              <div>
                <h2>{medicines.length}</h2>
                <p>Upcoming Reminders</p>
              </div>
            </div>

            {/* TAKEN */}

            <div className="stat-card">
              <div className="stat-icon">
                <FaCheckCircle />
              </div>
              <div>
                <h2>{takenToday}</h2>
                <p>Taken Today</p>
              </div>
            </div>
          </div>

          {/* DASHBOARD GRID */}
          <div className="dashboard-grid">

            {/* TODAY'S MEDICINES */}
            <div className="dashboard-section">
              <div className="section-heading">
                <h2>Today's Medicines</h2>
                <Link to="/medicines">View All</Link>
              </div>

              {/* SEARCH RESULT */}
              {filteredMedicines.length === 0 ? (
                <div className="empty">
                  <FaPills />
                  <p>{search ? "No medicine found.": "No medicines scheduled for today."}</p>
                </div>
              ) : (
                  filteredMedicines.map((medicine) => (
                    <div className="medicine-row" key={medicine.id}>

                      {/* ICON */}
                      <div className="medicine-icon">
                        <FaPills />
                      </div>

                      {/* DETAILS */}
                      <div className="medicine-details">
                        <h3>{medicine.name}</h3>
                        <p>{medicine.dosage}</p>
                      </div>


                      {/* TIME */}

                      <div className="medicine-time">
                        <FaClock />
                         {formatTime(medicine.time)}
                      </div>


                      {/* TAKE BUTTON */}

                      <button className="take-btn" onClick={() => markTaken(medicine)}>
                        {medicine.taken ? "✅ Taken" : "☑️ Take"}
                      </button>
                    </div>
                  )
                )
              )}
            </div>


            {/* NEXT REMINDER */}
            <div className="dashboard-section">
              <div className="section-heading">
                <h2> Next Reminder</h2>
              </div>
              {medicines.length > 0 ? (
                <div className="next-reminder">
                  <FaBell />
                  <h3>{medicines[0].name}</h3>
                  <p>{medicines[0].dosage}</p>
                 <strong>{formatTime(medicines[0].time)}</strong>
                  <small>{medicines[0].date}</small>
                </div>
              ) : (
                <div className="empty">
                  <FaBell />
                  <p>No upcoming reminders.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Dashboard