import React, { useState } from 'react';
import GroupsPage from '../Groups/GroupsPage';
import Profile from '../Profile/Profile';
import './merge.css'; 
import Header from '../Header/Header';

const Dashboard: React.FC = () => {
  const [showProfile, setShowProfile] = useState(true);

  return (
    <>
      <Header />
      <div className='show-profile-container'>
        <div></div>
      {!showProfile && (
          <button
            className="show-profile-btn"
            onClick={() => setShowProfile(true)}
          >
            Show Profile
          </button>
        )}
        </div>
      <div className="dashboard-container">
        <div className={`groups-section ${showProfile ? "shrink" : ""}`}>
          <GroupsPage />
        </div>

        {showProfile && (
          <div className="profile-section">
            <Profile />
            <button
              className="close-profile-btn"
              onClick={() => setShowProfile(false)}
            >
              Close Profile
            </button>
          </div>
        )}

        
      </div>
    </>
  );
};



export default Dashboard;