import './App.css'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "./LoginPage/LoginPage";
import SignUpPage from "./SignUpPage/SignUpPage";
import ForgotPassword from './ForgotPassword/ForgotPassword';
import AboutUs from './AboutUs/AboutUs';
import Profile from './Profile/Profile';
import GroupProfile from './GroupProfile/GroupProfile';
import CreatGroup from './CreatGroup/CreatGroup';
import LandingPage from './LandingPage/LandingPage';
import GroupMembers from './GroupMembers/GroupMembers'
import GroupsPage from './Groups/GroupsPage';
import MergedPage from './merge/mergedpage';



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/reset-password/:param1/:param2" element={<ForgotPassword />} />
        <Route path="/success" element={<Profile />} />
        <Route path="/AboutUs" element={<AboutUs Heading='About us'/>}/>
        <Route path="/Profile" element={<Profile/>}/>
        <Route path={`/GroupProfile/:Title`} element={<GroupProfile/>}/>
        <Route path="/CreateGroup" element={<CreatGroup/>}/>
        <Route path="/group-members" element={<GroupMembers/>}/>
        <Route path="/Groups" element={<GroupsPage/>}/>
        <Route path="/merge" element={<MergedPage/>}/>

        
      </Routes>
    </Router>
  );
};

export default App
