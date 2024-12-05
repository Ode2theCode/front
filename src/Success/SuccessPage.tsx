import { useForm } from "react-hook-form";
import "./SuccessPage.css";
import {
  Alert,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Button,
} from "@mui/material";

const SuccessPage = () => {
  return (
    <div className="success-page">
      <h1>Success! Your email has been verified.</h1>
    </div>
  );
};

export default SuccessPage;
