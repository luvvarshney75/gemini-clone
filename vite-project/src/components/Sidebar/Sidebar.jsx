import React from "react";
import { useState } from "react";
import { assets } from "../../assets/assets";
import "./Sidebar.css";
const Sidebar = () => {

const [extended, setExtended] = useState(false);

  return (
    <div className="sidebar">
      <div className="top">
        <img className="menu" src={assets.menu_icon} alt="Menu" onClick={() => setExtended(!extended)} />
        <div className="newchat">
          <img src={assets.plus_icon} alt="Add" />
       {extended? <p>New Chat</p> : null}
        </div>

{extended?<div className="recent">
          <p className="recent-title">Recent</p>
          <div className="recent-entry">
            <img src={assets.message_icon} alt="Chat" />
            
            <p>what is react </p>
          </div>
        </div>: null}
        
      </div>
      <div className="bottom">
<div className="bottom-item recent-entry">
  <img src={assets.question_icon} alt="Profile" />
 {extended? <p>Help</p> : null}
</div>


<div className="bottom-item recent-entry">
  <img src={assets.history_icon} alt="Profile" />
  {extended? <p>History</p> : null} 
</div>

<div className="bottom-item recent-entry">
  <img src={assets.setting_icon} alt="Profile" />
  {extended? <p>Setting</p> : null}
</div>


      </div>
    </div>
  );
};

export default Sidebar;
