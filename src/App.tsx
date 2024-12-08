import './App.css'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "./LoginPage/LoginPage";
import SignUpPage from "./SignUpPage/SignUpPage";
import ForgotPassword from './ForgotPassword/ForgotPassword';
import AboutUs from './AboutUs/AboutUs';
import GroupProfile from './GroupProfile/GroupProfile';
import LandingPage from './LandingPage/LandingPage';
import GroupMembers from './GroupMembers/GroupMembers'
import MergedPage from './merge/mergedpage';



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/reset-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<MergedPage />} />
        <Route path="/AboutUs" element={<AboutUs Heading='About us'/>}/>
        <Route path={`/GroupProfile/:Title`} element={<GroupProfile/>}/>
        <Route path="/group-members" element={<GroupMembers/>}/>

        
      </Routes>
    </Router>
  );
};

export default App
