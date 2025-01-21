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
          <button
            className="show-profile-btn"
            onClick={() => setShowProfile(prev=>!prev)}
          >
            {showProfile==true?"Close Profile":"Show Profile"}
          </button>
        </div>
      <div className="dashboard-container">
        <div className={`groups-section ${showProfile ? "shrink" : ""}`}>
          <GroupsPage />
        </div>

        {showProfile && (
          <div className="profile-section">
            <Profile />
          </div>
        )}

        
      </div>
    </>
  );
};



export default Dashboard;