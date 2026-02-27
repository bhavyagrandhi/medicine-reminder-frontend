import { useEffect, useState } from "react";
import {
  getMedicines,
  createMedicine,
  updateMedicine,
  deleteMedicine,
  refillMedicine,
} from "../services/api";

function MedicinesPage() {
  const [medicines, setMedicines] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    stock: "",
    dailyDose: "",
    reminderTime: "",
    userId: 1,
  });

  useEffect(() => {
    loadMedicines();
  }, []);

  const loadMedicines = async () => {
    const data = await getMedicines();
    setMedicines(data);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingId) {
      await updateMedicine(editingId, formData);
      setEditingId(null);
    } else {
      await createMedicine(formData);
    }

    setFormData({
      name: "",
      stock: "",
      dailyDose: "",
      reminderTime: "",
      userId: 1,
    });

    loadMedicines();
  };

  const handleDelete = async (id) => {
    await deleteMedicine(id);
    loadMedicines();
  };

  const handleRefill = async (id) => {
    const quantity = prompt("Enter refill quantity:");
    if (!quantity || quantity <= 0) return;
    await refillMedicine(id, quantity);
    loadMedicines();
  };

  const handleEdit = (med) => {
    setEditingId(med.id);
    setFormData({
      name: med.name,
      stock: med.stock,
      dailyDose: med.dailyDose,
      reminderTime: med.reminderTime,
      userId: med.userId,
    });
  };

  return (
    <>
      <div className="section">
        <h2>{editingId ? "Edit Medicine" : "Add Medicine"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Medicine Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="dailyDose"
            placeholder="Daily Dose"
            value={formData.dailyDose}
            onChange={handleChange}
            required
          />

          <input
            type="time"
            name="reminderTime"
            value={formData.reminderTime}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editingId ? "Update" : "Add"}
          </button>
        </form>
      </div>

      <div className="section">
        <h2>All Medicines</h2>

        <div className="medicine-grid">
          {medicines.map((med) => (
            <div
              key={med.id}
              className="card"
              style={{
                border: med.stock < 5 ? "2px solid red" : "none",
              }}
            >
              <h3>{med.name}</h3>
              <p>Stock: {med.stock}</p>
              <p>Dose: {med.dailyDose}</p>
              <p>Reminder: {med.reminderTime}</p>

              <button onClick={() => handleEdit(med)}>
                Edit
              </button>

              <button onClick={() => handleDelete(med.id)}>
                Delete
              </button>

              <button onClick={() => handleRefill(med.id)}>
                Refill
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default MedicinesPage;