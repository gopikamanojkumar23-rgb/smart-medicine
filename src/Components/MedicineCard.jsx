 
function MedicineCard({ medicine, deleteMedicine, markTaken}) { 
 
  return ( 
    <div className="medicine-card"> 
      <h2>💊 {medicine.name}</h2> 
      <p>Dosage: {medicine.dosage}</p> 
      <p>📅 Date: {medicine.date}</p> 
      <p>⏰ Time: {medicine.time}</p>         
      <button onClick={() => markTaken(medicine)}>{medicine.taken ? "✅ Medicine Taken" : "☑️ Mark as Taken"}</button> 
       <button onClick={() => deleteMedicine(medicine.id)}> 🗑️ Delete </button> 
      </div> 
  ); 
} 
 
export default MedicineCard 
