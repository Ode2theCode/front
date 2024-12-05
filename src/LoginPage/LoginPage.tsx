import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import userService from "../services/user-service";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, CircularProgress } from "@mui/material";
import "./LoginPage.css"
import { toast, ToastContainer } from "react-toastify";
const schema = z.object({
  username: z.string().min(3, { message: 'username must be at least 8 characters' }),
 password: z.string().min(3, { message: 'password must be at least 12 characters for safety' })
});

type FormData = z.infer<typeof schema>;
const LoginPage: React.FC = () => {
  
  const { register, handleSubmit, formState: {errors}, } = useForm<FormData>({ resolver: zodResolver(schema) });
  const [error, setError] = useState('');
  const [isLoading, setLoading] = useState(false);
  const navigate = useNavigate(); 
  const onSubmit = (data:FormData) => {
    addUser(data); 
  }


  const addUser = (user:FormData) => {

    setLoading(true);
    userService.logInUser(user)
    .then((res) => {
      console.log(res.data);
      localStorage.setItem("Token",res.data.access_token);
      toast.success('Login Successfull', {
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
      navigate("/success");
    })
    .catch( (err) => { 
      const errorMsg =  err.response.data.detail || 'An error occurred';
      setError(errorMsg);
      setLoading(false);
    
      toast.error(`${errorMsg}`, {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        // transition: {Bounce},
        });
    });      
  }





  return (
    <div className="login-page">
      
      <div className="welcome-section">
        {/* <h1>WELCOME BACK!</h1>
        <p>
          Lorem ipsum dolor amet, consectetur dipiscing elit. Praesent euismod ligula ut nisi interdum, vitae fringilla mauris.
        </p> */}
      </div>
      <div className="login-section">
        <h2 className="heading">Login</h2>
        {/* {error && <Alert severity="error">{error}</Alert>} */}
        <ToastContainer />
        <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input {...register('username')} className="Filed" type="text" id="username" placeholder="Username" />
            <i className="fa fa-user-plus icon"></i>
            {errors.username && <Alert severity="error">{errors.username.message}</Alert>}
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input {...register('password')}  type="password" id="password" placeholder="Password" />
            <i className="fa fa-key icon"></i>
            {errors.password && <Alert severity="error">{errors.password.message}</Alert>}
          </div>
          <a href="#" className="forgot-password">Forget Password?</a>
          {!isLoading && <button type="submit" className="button-18">Login</button>}
          {isLoading && <CircularProgress className="Circular" />}
        </form>
        <p className="sign-up">
          Doesn’t have an account yet? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
