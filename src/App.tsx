import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "./LoginPage/LoginPage";
import SignUpPage from "./SignUpPage/SignUpPage";
import ForgotPassword from './ForgotPassword/ForgotPassword';
import AboutUs from './AboutUs/AboutUs';
import LandingPage from './LandingPage/LandingPage';
import MergedPage from './merge/mergedpage';
import MainGroupWindow from "./MainGroupWindow/MainGroupWindow";
import { useEffect } from "react";
import { ToastContainer, toast } from 'react-toastify';
//import 'react-toastify/dist/ReactToastify.css';

function App() {
  

  useEffect(() => {
    const socket = new WebSocket(`wss://freediscussion.liara.run/ws/notifications/${localStorage.getItem("token")??""}/`);
    socket.onopen = () => {
        console.log('WebSocket connection established.');
    };

   
    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log('Notification received:', data["message"]);
      
      // Ensure you pass the correct message to the toast
      if (data?.message) {
        toast.success(data.message); // Use data.message for the toast
      } else {
        console.warn('Message is missing in the received data:', data);
      }
    };

    socket.onclose = (event) => {
        console.log('WebSocket connection closed:', event.code, event.reason);
    };

  },[])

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
      </Routes>
    </Router>
  );
}

export default App
