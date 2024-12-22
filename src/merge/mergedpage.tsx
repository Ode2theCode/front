// Dashboard.tsx
import React from 'react';
import GroupsPage from '../Groups/GroupsPage';
import Profile from '../Profile/Profile';
import './merge.css'; // We'll create this CSS file next
import Footer from '../Footer/Footer';
import Header from '../Header/Header';

const Dashboard: React.FC = () => {
  return (
    <>
    <div style={{marginTop:"80px"}}>
    <Header />
    </div>
    <div className="dashboard-container">
      <div className="groups-section">
        <GroupsPage />
      </div>
      <div className="profile-section">
        <Profile />
      </div>
    </div>
    <div style={{marginTop:"70px"}}>
    <Footer />
    </div>
    </>
  );
};

export default Dashboard;