import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin.css";

const Admin = () => {
  const navigate = useNavigate();

  const [selectedCity, setSelectedCity] = useState("Mangalore");
  const [hospitals, setHospitals] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    specialisation: "",
    contact: "",
    procedures: "",
  });

  // ✅ FETCH DATA FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:5000/api/hospitals")
      .then((res) => res.json())
      .then((data) => {
        console.log("DATA:", data); // debug
        setHospitals(data);
      })
      .catch((err) => console.error("Error:", err));
  }, []);

  // ✅ FIXED FILTER (VERY IMPORTANT)
  const filteredHospitals = hospitals.filter((h) =>
    h.hospital_loc?.toLowerCase().includes(selectedCity.toLowerCase())
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddHospital = () => {
    if (formData.name && formData.location) {
      if (editingId) {
        setHospitals((prev) =>
          prev.map((h) =>
            h.hospital_id === editingId
              ? {
                  ...h,
                  hospital_name: formData.name,
                  hospital_loc: formData.location,
                  specialisation: formData.specialisation,
                  contact: formData.contact,
                  procedures: formData.procedures,
                }
              : h
          )
        );
        setEditingId(null);
      } else {
        const newHospital = {
          hospital_id: Date.now(),
          hospital_name: formData.name,
          hospital_loc: formData.location,
          specialisation: formData.specialisation,
          contact: formData.contact,
          procedures: formData.procedures,
        };

        setHospitals((prev) => [...prev, newHospital]);
      }

      setFormData({
        name: "",
        location: "",
        specialisation: "",
        contact: "",
        procedures: "",
      });

      setShowForm(false);
    }
  };

  const handleEditHospital = (hospital) => {
    setFormData({
      name: hospital.hospital_name,
      location: hospital.hospital_loc,
      specialisation: hospital.specialisation,
      contact: hospital.contact,
      procedures: hospital.procedures,
    });

    setEditingId(hospital.hospital_id);
    setShowForm(true);
  };

  const handleDeleteHospital = (id) => {
    setHospitals((prev) =>
      prev.filter((h) => h.hospital_id !== id)
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="admin-header">
        <div className="admin-branding">
          <h1>🏥 MediOptimise Admin</h1>
          <p>Hospital Management System</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Controls */}
      <div className="admin-controls">
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
        >
          <option value="Mangalore">Mangalore</option>
          <option value="Udupi">Udupi</option>
        </select>

        <button
          className="add-hospital-btn"
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
          }}
        >
          ➕ Add Hospital
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="form-section">
          <input
            name="name"
            placeholder="Hospital Name"
            value={formData.name}
            onChange={handleInputChange}
          />
          <input
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleInputChange}
          />
          <input
            name="specialisation"
            placeholder="Specialisation"
            value={formData.specialisation}
            onChange={handleInputChange}
          />
          <input
            name="contact"
            placeholder="Contact"
            value={formData.contact}
            onChange={handleInputChange}
          />
          <textarea
            name="procedures"
            placeholder="Procedures"
            value={formData.procedures}
            onChange={handleInputChange}
          />

          <button onClick={handleAddHospital}>
            {editingId ? "Update" : "Add"}
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="admin-stats">
        <div>Total Hospitals: {hospitals.length}</div>
        <div>In {selectedCity}: {filteredHospitals.length}</div>
        <div>Active ✓</div>
      </div>

      {/* Hospitals */}
      <div className="hospitals-section">
        <h3>Hospitals in {selectedCity}</h3>

        {filteredHospitals.length === 0 ? (
          <p>No hospitals added yet</p>
        ) : (
          filteredHospitals.map((hospital) => (
            <div key={hospital.hospital_id}>
              <h4>{hospital.hospital_name}</h4>
              <p>📍 {hospital.hospital_loc}</p>
              <p>🩺 {hospital.specialisation}</p>
              <p>📞 {hospital.contact}</p>

              <button onClick={() => handleEditHospital(hospital)}>
                Edit
              </button>
              <button onClick={() => handleDeleteHospital(hospital.hospital_id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Admin;