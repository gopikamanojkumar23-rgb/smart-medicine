import React, { useEffect, useState } from "react";

function ViewMedicines() {
  const [medicines, setMedicines] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/medicines")
      .then(response => response.json())
      .then(data => {
        setMedicines(data);
      });
  }, []);

  return (
    <div>
      <h2>All Medicines</h2>
      {medicines.map((medicine) => (
        <div key={medicine.id}>
          <h3>{medicine.name}</h3>
          <p>Time:{formatTime(medicine.time)}</p>
          <p>Dosage: {medicine.dosage}</p>
        </div>
      ))}
    </div>
  );
}

export default ViewMedicines