import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import userService from "../services/user-service";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, CircularProgress, Dialog, DialogTitle, DialogContent } from "@mui/material";
import { toast, ToastContainer } from "react-toastify";
import "./LoginPage.css";
import { AxiosError } from "axios";

interface resetConfirmEmail {
  email: string,
}

const schema = z.object({

  username: z.string().min(3, { message: "Username must be at least 3 characters" }),
  password: z.string().min(3, { message: "Password must be at least 8 characters for safety" }),

});

const emailSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
});

type FormData = z.infer<typeof schema>;
type EmailFormData = z.infer<typeof emailSchema>;

const LoginPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });
  const {
    register: registerEmail,
    handleSubmit: handleEmailSubmit,
    formState: { errors: emailErrors },
    reset: resetEmailForm,
  } = useForm<EmailFormData>({ resolver: zodResolver(emailSchema) });


  const [isLoading, setLoading] = useState(false);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const navigate = useNavigate();

  const onSubmit = (data: FormData) => {
    addUser(data);
  };

  const addUser = (user: FormData) => {
    setLoading(true);
    userService
      .logInUser(user)
      .then((res) => {
        //console.log(res.data);
        const token = res.data.access_token;
        if (!token) {
          throw new Error("Token not found in response");
        }
        localStorage.setItem("token", token);
        //console.log("token is saved",token);
        toast.success("Login Successful", {
          position: "top-center",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
        setLoading(false);
        navigate("/dashboard");
      })
      .catch((error: AxiosError) => {
        if (error.response) {
          const statusCode = error.response.status;
          // Navigate to the appropriate error page based on status code
          switch (statusCode) {
            case 400:
              navigate("/Error400");
              break;
            case 401:
              navigate("/Error401");
              break;
            case 403:
              navigate("/Error403");
              break;
            case 404:
              navigate("/Error404");
              break;
            case 500:
              navigate("/Error500");
              break;
            default:
              // For other status codes, navigate to a generic error page or show a message
              navigate("/Error500");
              break;
          }
        } else if (error.request) {
          // The request was made but no response was received
          toast.error('No response received from the server.', {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
        } else {
          // Something happened in setting up the request that triggered an Error
          toast.error(`An unexpected error occurred: ${error.message}`, {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
        };
      });
  };

  const handleForgetPassword = (data: EmailFormData) => {
    const payload: resetConfirmEmail = { email: data.email };
    userService
      .resetConfirmPassword(payload)
      .then(() => {
        toast.success("Email sent successfully", {
          position: "top-center",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
        setDialogOpen(false);
      })
      .catch((error) => {
        const errorMsg = error.response?.data?.detail || "Failed to send email";
        if (error.response) {
          const statusCode = error.response.status;
          // Navigate to the appropriate error page based on status code
          switch (statusCode) {
            case 400:
              navigate("/Error400");
              break;
            case 401:
              navigate("/Error401");
              break;
            case 403:
              navigate("/Error403");
              break;
            case 404:
              navigate("/Error404");
              break;
            case 500:
              navigate("/Error500");
              break;
            default:
              // For other status codes, navigate to a generic error page or show a message
              navigate("/Error500");
              break;
          }
        } else if (error.request) {
          // The request was made but no response was received
          toast.error('No response received from the server.', {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
        } else {
          // Something happened in setting up the request that triggered an Error
          toast.error(`An unexpected error occurred: ${errorMsg}`, {
            position: "top-center",
            autoClose: 2000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
          });
        };
      });
  };

  const handleOpenDialog = () => {
    resetEmailForm(); // Clear the email form
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    resetEmailForm(); // Clear the email form
    setDialogOpen(false);
  };

  return (
    <div>
    <div className="login-page">
      <div className="welcome-section"></div>
      <div className="login-section">
        <h2 className="heading">Login</h2>
        <ToastContainer />
        <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input {...register("username")} className="Field" type="text" id="username" placeholder="Username" />
            <i className="fa fa-user-plus icon"></i>
            {errors.username && <Alert style={{width:"300px"}} severity="error">{errors.username.message}</Alert>}
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input {...register("password")} type="password" id="password" placeholder="Password" />
            <i className="fa fa-key icon"></i>
            {errors.password && <Alert style={{width:"300px"}} severity="error">{errors.password.message}</Alert>}
          </div>

          <p className="forgot-password">
            <span onClick={handleOpenDialog} style={{ cursor: "pointer", textDecoration: "underline", color: "blue" }}>
              Forget Password?
            </span>
          </p>

          {!isLoading && <button type="submit" className="button-18">Login</button>}
          {isLoading && <CircularProgress className="Circular" />}
        </form>
        <p className="sign-up">
          Doesn’t have an account yet? <Link to="/signup">Sign Up</Link>
        </p>
      </div>

      {/* Modal for Forget Password */}
     {/* Modal for Forget Password */}
<Dialog
  open={isDialogOpen}
  onClose={handleCloseDialog}
  PaperProps={{
    style: { width: "400px", textAlign: "center", padding: "20px" }, // Center alignment and spacing
  }}
>
  <DialogTitle style={{ fontSize: "18px", fontWeight: "bold" }}>
    PLEASE ENTER YOUR EMAIL ADDRESS 
  </DialogTitle>
  <DialogContent style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "15px" }}>
    <img
      src="src/gif/icons8-email-open-100.png" // Replace with the correct path to your email icon
      alt="Email Icon"
      style={{ width: "80px", height: "80px" }}
    />
    <p style={{ fontSize: "14px", color: "#666", margin: 0 }}>
      Enter your email address to reset your password
    </p>
    <form onSubmit={handleEmailSubmit(handleForgetPassword)} style={{ width: "100%" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
        <input
          {...registerEmail("email")}
          type="email"
          id="email"
          placeholder="Enter email address"
          style={{
            width: "90%",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            textAlign: "center",
          }}
        />
        {emailErrors.email && (
          <Alert severity="error" style={{ fontSize: "12px", width: "90%" }}>
            {emailErrors.email.message}
          </Alert>
        )}
        <button
          type="submit"
          style={{
            width: "90%",
            padding: "10px",
            backgroundColor: "#112D32",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          continue
        </button>
      </div>
    </form>
  </DialogContent>
</Dialog>


    </div>
    
</div>

  );
};

export default LoginPage