import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "./LoginPage/LoginPage";
import SignUpPage from "./SignUpPage/SignUpPage";
import ForgotPassword from './ForgotPassword/ForgotPassword';
import AboutUs from './AboutUs/AboutUs';
import LandingPage from './LandingPage/LandingPage';
import MergedPage from './merge/mergedpage';
import MainGroupWindow from "./MainGroupWindow/MainGroupWindow";
import { useEffect,useRef } from "react";
import { ToastContainer, toast } from 'react-toastify';
import Team from "./Team/Team";
//import 'react-toastify/dist/ReactToastify.css';

function App() {
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (socketRef.current) return; 

    const socket = new WebSocket(`wss://freediscussion.liara.run/ws/notifications/${localStorage.getItem("token") ?? ""}/`);
    socketRef.current = socket;

    socket.onopen = () => {
      console.log('WebSocket connection established.');
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log('Notification received:', data["message"]);
      toast.success(data.message); 
    };

    socket.onclose = (event) => {
      console.log('WebSocket connection closed:', event.code, event.reason);
    };

  },[])

  return (
    
    <Router>
      <ToastContainer position="top-center" newestOnTop={true} role="alert" limit={1} />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/reset-password" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<MergedPage />} />
        <Route path="/AboutUs" element={<AboutUs Heading='About us'/>}/>
        <Route path="/main-group-window/:Title" element={<MainGroupWindow/>}/>
        <Route path="/team" element={<Team/>}/>
      </Routes>
    </Router>
  );
}

export default App
