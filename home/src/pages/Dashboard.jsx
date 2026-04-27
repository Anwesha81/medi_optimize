import React, { useState, useEffect } from "react";
import "./Dashboard.css";

const Dashboard = () => {
  const [selectedCity, setSelectedCity] = useState("Mangalore");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/hospitals");
        if (!response.ok) {
          throw new Error(`API request failed with status ${response.status}`);
        }
        const data = await response.json();
        setHospitals(Array.isArray(data) ? data : []);
        setErrorMessage("");
      } catch (error) {
        console.error("Error fetching hospitals:", error);
        setHospitals([]);
        setErrorMessage("Could not load hospitals. Please verify backend server and database connection.");
      } finally {
        setLoading(false);
      }
    };
    fetchHospitals();
  }, []);

  const filteredHospitals = hospitals.filter(h => {
  const locationMatch =
    h.hospital_loc &&
    h.hospital_loc.toLowerCase().includes(selectedCity.toLowerCase());

  const categoryMatch =
    selectedCategory === "All" ||
    (h.procedures &&
      h.procedures.toLowerCase().includes(selectedCategory.toLowerCase()));

  return locationMatch && categoryMatch;
});

const allSpecialties = filteredHospitals
  .flatMap(h => h.procedures ? h.procedures.split(",") : [])
  .map(s => s.trim().toLowerCase());

const uniqueSpecialties = [...new Set(allSpecialties)];

const emergencyHospitalsCount = filteredHospitals.filter(h => {
  const has24x7Timing =
    typeof h.emergency_timings === "string" &&
    h.emergency_timings.toLowerCase().includes("24/7");

  const hasEmergencyProcedure =
    typeof h.procedures === "string" &&
    h.procedures.toLowerCase().includes("emergency");

  return has24x7Timing || hasEmergencyProcedure;
}).length;

  return (
    <div className="dashboard">
      
      {/* Header */}
      <div className="header">
        <div>
          <h1>Hospital Directory</h1>
          <p>City overview & management</p>
        </div>

        <div className="header-actions">
          <div className="city-selector-wrapper" >
            <span className="location-icon">📍</span>
            <select 
              className="city-selector"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
            >
              <option value="Mangalore">Mangalore</option>
              <option value="Udupi">Udupi</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="stats">
        <div className="card">
          <h4>Total hospitals</h4>
          <p>{filteredHospitals.length}</p>
          <span>For {selectedCity}</span>
        </div>

        <div className="card">
          <h4>Active</h4>
          <p>{uniqueSpecialties.length}</p>
          <span className="green">● Online</span>
        </div>

        <div className="card">
          <h4>Specialties</h4>
          <p>{uniqueSpecialties.length}</p>
          <span>Across all hospitals</span>
        </div>

        <div className="card">
          <h4>Emergency 24/7</h4>
          <p>{emergencyHospitalsCount}</p>
          <span className="orange">● Available</span>
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        <div className="filters">
            <button onClick={() => setSelectedCategory("All")}>All</button>
            <button onClick={() => setSelectedCategory("Cardiology")}>Cardiology</button>
            <button onClick={() => setSelectedCategory("Neurology")}>Neurology</button>
            <button onClick={() => setSelectedCategory("Oncology")}>Oncology</button>
            <button onClick={() => setSelectedCategory("Orthopedics")}>Orthopedics</button>
        </div>
      </div>

      

      {/* Table */}
      <div className="table-card" style={{ textAlign: 'left' }}>
        <h3>Hospitals in {selectedCity}</h3>
        {loading ? (
          <p className="empty">Loading hospitals...</p>
        ) : errorMessage ? (
          <p className="empty">{errorMessage}</p>
        ) : filteredHospitals.length > 0 ? (
          <div style={{ overflowX: 'auto', marginTop: '15px' }}>
            <table className="hospitals-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Contact</th>
                  <th>Specialities</th>
                  <th>Rating</th>
                </tr>
              </thead>
              <tbody>
                {filteredHospitals.map(h => (
  <tr key={h.hospital_id || h.HOSPITAL_ID}>
    <td><strong>{h.hospital_name || h.HOSPITAL_NAME}</strong></td>
    <td>{h.specialisation || h.SPECIALISATION}</td>
    <td>{h.contact || h.CONTACT}</td>
    <td>{h.procedures || h.PROCEDURES}</td>
    <td>{(h.reviews || h.REVIEWS) || 0}/5</td>
  </tr>
))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty">No hospitals found for {selectedCity}</p>
        )}
      </div>

      

    </div>
  );
};

export default Dashboard;