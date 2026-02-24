import { useState } from "react";
import { GoRocket } from "react-icons/go";
import { FaUserTie } from "react-icons/fa";

import "./index.css";

function App() {
  const [showStatus, setShowStatus] = useState(false);

  return (
    <div className="container">
      {/* LEFT SIDE */}
      <div className="left">
        <p className="small-title">PORTFOLIO</p>

        <h1>
          Welcome to <br /> My Portfolio
        </h1>

        <p className="description">
          Thank you for visiting. Explore my journey,
          skills, and the projects that define my path
          in Information Technology.
        </p>

        <button onClick={() => setShowStatus(true)}>
          View the Entire Portfolio →
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <div className="profile-circle">
          <FaUserTie />
        </div>

        <h2>Dinesh Kumar A</h2>

        <p className="degree">🎓 B.Tech Information Technology</p>

        <div className="divider"></div>

        {showStatus && (
          <div className="status">
            <GoRocket className="rocket-icon" />
            <span>
              Portfolio in progress — launching soon
              <span className="dots">
                <span>.</span>
                <span>.</span>
                <span>.</span>
              </span>
            </span>
          </div>

        )}
      </div>
    </div>
  );
}

export default App;
