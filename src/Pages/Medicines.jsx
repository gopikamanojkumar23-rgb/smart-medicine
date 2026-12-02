import React, { useEffect, useState } from "react";
import MedicineCard from "../Components/MedicineCard";
import {getAllMedicineAPI,deleteMedicineAPI,markMedicineTakenAPI} from "../Services/allAPI";

function Medicines() {
  const [medicines, setMedicines] = useState([]);
  useEffect(() => {
    getMedicines();
  }, []);
  const getMedicines = async () => {
    const response = await getAllMedicineAPI();
    if (response.status === 200) {
      setMedicines(response.data);
    }
  };

  const deleteMedicine = async (id) => {
    const response = await deleteMedicineAPI(id);
    if (response.status === 200) {
      getMedicines();
    }
  };

  const markTaken = async (medicine) => {
    const response = await markMedicineTakenAPI(
      medicine.id,
      !medicine.taken
    );
    if (response.status === 200) {
      getMedicines();
    }
  };

  // Get today's date
  const today = new Date().toISOString().split("T")[0];

  // Only today's medicines
  const todaysMedicines = medicines.filter((medicine) => medicine.date === today);
  return (
    <div className="page">
      <h1>Today's Medicines</h1>
      {todaysMedicines.length === 0 ? (
        <p>No medicines scheduled for today.</p>
      ) : (
        todaysMedicines.map((medicine) => (
          <MedicineCard key={medicine.id} medicine={medicine} deleteMedicine={deleteMedicine} markTaken={markTaken}/>
        ))
      )}
    </div>
  );
}

export default Medicines
