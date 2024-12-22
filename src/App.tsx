import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "./LoginPage/LoginPage";
import SignUpPage from "./SignUpPage/SignUpPage";
import ForgotPassword from './ForgotPassword/ForgotPassword';
import AboutUs from './AboutUs/AboutUs';
import LandingPage from './LandingPage/LandingPage';
import MergedPage from './merge/mergedpage';
import MainGroupWindow from "./MainGroupWindow/MainGroupWindow";
import LiveChat from "./LiveChat/LiveChat";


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
        <Route path="/main-group-window/:Title" element={<MainGroupWindow/>}/>
        <Route path="/live-chat" element={<LiveChat />} />
      </Routes>
    </Router>
  );
}

export default App;
