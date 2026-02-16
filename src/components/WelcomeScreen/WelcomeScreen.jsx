import React, { useState, useEffect } from "react";
import { FaPen, FaCheck, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";

// Import your Lottie JSON files
import weatherCloudAnimation from "../../assets/weather-cloud-animation.json";
import smilingMascotAnimation from "../../assets/smiling-mascot.json";
import starSuccessAnimation from "../../assets/Star-Success.json"; // NEW IMPORT

import "./WelcomeScreen.scss";

const WelcomeScreen = () => {
  const [name, setName] = useState("");
  const [isEditing, setIsEditing] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false); // NEW STATE
  const navigate = useNavigate();

  useEffect(() => {
    const savedName = localStorage.getItem("userName");
    if (savedName) {
      setName(savedName);
      setIsEditing(false);
    }
  }, []);

  // Generic function to handle success animation then navigate
  const handleAction = (type) => {
    if (type === 'login') {
      const userName = name.trim();
      if (!userName) {
        alert("Please enter your name first! 🦊");
        return;
      }
      localStorage.setItem("userName", userName);
    }

    // 1. Show Animation
    setShowSuccess(true);

    // 2. Wait for 2 seconds (animation duration) then navigate
    setTimeout(() => {
      if (type === 'login') {
        navigate("/customize-hero");
      } else {
        navigate("/signup");
      }
    }, 2000); // 2000ms = 2 seconds delay
  };

  return (
    <div className="creative-screen">
      
      {/* --- Existing Background Animations --- */}
      <div className="lottie-cloud">
        <Lottie animationData={weatherCloudAnimation} loop={true} />
      </div>
      <div className="lottie-mascot">
        <Lottie animationData={smilingMascotAnimation} loop={true} />
      </div>

      {/* --- NEW: Success Overlay Animation --- */}
      {showSuccess && (
        <div className="lottie-success-overlay">
          <Lottie 
            animationData={starSuccessAnimation} 
            loop={false} // Play only once
            style={{ width: 300, height: 300 }} // Adjust size if needed
          />
        </div>
      )}

      {/* --- Main Box --- */}
      <div className={`creative-box ${showSuccess ? 'fade-out' : ''}`}>
        
        <div className="header-content">
          <h1 className="main-title">FunLearn Jr.</h1>
          <p className="subtitle">Your Magical Adventure Begins! ✨</p>
        </div>

        <div className={`input-container ${isEditing ? 'active' : ''}`}>
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Enter your name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={!isEditing}
              onKeyPress={(e) => e.key === 'Enter' && handleAction('login')}
            />
            <span className="status-text">
              {isEditing ? "Type to Login" : <><FaLock size={10} /> Profile Locked</>}
            </span>
          </div>
          <button className="icon-btn" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? <FaCheck /> : <FaPen size={12} />}
          </button>
        </div>

        <div className="button-group">
          <button className="btn btn-login" onClick={() => handleAction('login')}>
              Let's Go! 🚀
          </button>
          <button className="btn btn-start" onClick={() => handleAction('signup')}>
            Sign up
          </button>
        </div>

      </div>
    </div>
  );
};

export default WelcomeScreen;
