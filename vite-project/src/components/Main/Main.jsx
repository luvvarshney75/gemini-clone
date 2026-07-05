import React from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
const Main = () => {
  return (
    <div className="main">
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="Logo" />
      </div>
      <div className="main-container">
        <div className="great">
          <p><span>Hello, Luv</span></p>
          <p>How can I help you today?</p>
        </div>
        <div className="cards">
          <div className="card">
            <p>Suggest beautifull placves to see on an trip</p>
            <img src={assets.compass_icon} alt="Logo" />
          </div>

          <div className="card">
            <p>briefly summarise </p>
            <img src={assets.bulb_icon} alt="Logo" />
          </div>

          <div className="card">
            <p> brainstorm some creative ideas </p>
            <img src={assets.message_icon} alt="Logo" />
          </div>

          <div className="card">
            <p> improve the readibility </p>
            <img src={assets.code_icon} alt="Logo" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
