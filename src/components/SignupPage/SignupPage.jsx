import React, { useState } from "react";
import { FaRocket, FaUserPlus, FaArrowLeft, FaMapMarkerAlt, FaGraduationCap, FaMedal } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./SignupPage.scss"; 

const SignupPage = () => {
  const navigate = useNavigate();

  // 1. State for all Profile Fields
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    state: "",
    country: "",
    syllabus: "CBSE",
    classGrade: "5",
  });

  // 2. Rank Logic (Fixed start for new users, but visible for motivation)
  const [currentRank, setCurrentRank] = useState("Novice Explorer 🌟");

  const ranks = [
    { value: "Novice Explorer 🌟", label: "Novice Explorer 🌟 (Starting Rank)", disabled: false },
    { value: "Cadet 🚀", label: "Cadet 🚀 (Complete 5 Missions to Unlock)", disabled: true },
    { value: "Space Captain 🛡️", label: "Space Captain 🛡️ (Complete 10 Missions)", disabled: true },
    { value: "Galaxy Commander 👑", label: "Galaxy Commander 👑 (Complete All)", disabled: true }
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic Validation
    if (!formData.name || !formData.email) {
      alert("Please enter your Name and Email to start the mission! 🚀");
      return;
    }

    // 3. Save Data & Proceed
    localStorage.setItem("userProfile", JSON.stringify(formData));
    localStorage.setItem("userName", formData.name); // Important for Welcome/Home screen
    localStorage.setItem("userRank", currentRank);   // Save the assigned rank

    // Redirect to the main subject selection page
    navigate("/customize-hero");
  };

  return (
    <div className="creative-screen">
      {/* Background Blobs (Reused from Welcome Screen Style) */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      
      <div className="signup-card">
        <button className="back-btn" onClick={() => navigate("/")}>
          <FaArrowLeft /> Login
        </button>

        <h2><FaUserPlus /> New Cadet Registration</h2>
        <p>Fill in your details to get your Space Pass!</p>

        <form onSubmit={handleSubmit} className="signup-form">
          
          {/* --- Section 1: Identity --- */}
          <div className="input-group">
            <label>Cadet Name</label>
            <input 
              name="name" 
              type="text" 
              placeholder="Enter your full name" 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="input-group">
            <label>Email ID</label>
            <input 
              name="email" 
              type="email" 
              placeholder="parent@example.com" 
              onChange={handleChange} 
              required 
            />
          </div>

          {/* --- Section 2: Rank Badge (Motivational) --- */}
          <div className="input-group">
            <label>Assigned Rank & Badge</label>
            <div className="input-wrapper" style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
              <FaMedal style={{color: '#ffd700', fontSize: '1.5rem'}} />
              <select 
                value={currentRank} 
                onChange={(e) => setCurrentRank(e.target.value)}
                className="rank-dropdown"
              >
                {ranks.map((rank, index) => (
                  <option key={index} value={rank.value} disabled={rank.disabled}>
                    {rank.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* --- Section 3: Academic Info --- */}
          <div className="row">
            <div className="input-group">
              <label><FaGraduationCap /> Syllabus</label>
              <select name="syllabus" onChange={handleChange}>
                <option value="CBSE">CBSE</option>
                <option value="ICSE">ICSE</option>
                <option value="IGCSE">IGCSE</option>
                <option value="State Board">State Board</option>
              </select>
            </div>
            <div className="input-group">
              <label>Class</label>
              <select name="classGrade" onChange={handleChange}>
                <option value="4">Class 4</option>
                <option value="5">Class 5</option>
                <option value="6">Class 6</option>
                <option value="7">Class 7</option>
              </select>
            </div>
          </div>

          {/* --- Section 4: Location Details --- */}
          <div className="input-group">
            <label><FaMapMarkerAlt /> Address</label>
            <input 
              name="address" 
              type="text" 
              placeholder="House No, Street Area" 
              onChange={handleChange} 
            />
          </div>

          <div className="row">
            <div className="input-group">
              <input name="city" placeholder="City" onChange={handleChange} />
            </div>
            <div className="input-group">
              <input name="state" placeholder="State" onChange={handleChange} />
            </div>
          </div>
          
          <div className="input-group">
            <input name="country" placeholder="Country" onChange={handleChange} />
          </div>

          {/* --- Submit Button --- */}
          <button type="submit" className="start-btn">
            Login
          </button>

        </form>
      </div>
    </div>
  );
};

export default SignupPage;
