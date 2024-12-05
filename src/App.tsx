import './App.css'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "./LoginPage/LoginPage";
import SignUpPage from "./SignUpPage/SignUpPage";
import ForgotPassword from './ForgotPassword/ForgotPassword';
import AboutUs from './AboutUs/AboutUs';
import Profile from './Profile/Profile';
import GroupProfile from './GroupProfile/GroupProfile';
import CreatGroup from './CreatGroup/CreatGroup';



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/reset-password" element={<ForgotPassword />} />
        <Route path="/success" element={<Profile />} />
        <Route path="/AboutUs" element={<AboutUs Heading='About us'/>}/>
        <Route path="/Profile" element={<Profile/>}/>
        <Route path={`/GroupProfile/:Title`} element={<GroupProfile/>}/>
        <Route path="/CreateGroup" element={<CreatGroup/>}/>
      </Routes>
    </Router>
  );
};

export default App
