import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import ResetPasswordGif from "../gif/R.gif";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "../components/header";
import userService from "../services/user-service";

// Updated schema to include confirmPassword and password match validation
const schema = z
  .object({
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters for safety" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // Set the error on confirmPassword field
  });

type FormData = z.infer<typeof schema>;

const ForgotPassword: React.FC = () => {
  const { param1, param2 } = useParams<{ param1: string; param2: string }>();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  // Log uidb64 and token to the console
  useEffect(() => {
    console.log("UIDB64:", param1);
    console.log("Token:", param2);
  }, [param1, param2]);

  const onSubmit = (data: FormData) => {
    console.log("enter submit");
    console.log("UIDB64:", param1);
    console.log("Token:", param2);
    userService
      .resetPassword({ password: data.password }, param1, param2)
      .then((res) => {
        console.log("Password reset successfully");
        toast.success("Password reset successfully!", {
          position: "top-center",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
      })
      .catch((err) => {
        const errorMsg =
          err.response?.data?.detail || "Failed to reset password";
        toast.error(errorMsg, {
          position: "top-center",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
        });
      });
  };

  const onError = (errors: any, e: any) => {
    e.preventDefault();
    console.log("Validation errors:", errors);
    // Optionally, you can display an error message or toast here
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f4f4f9",
        overflow: "hidden",
      }}
    >
      <Header />
      <ToastContainer />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "80%",
          maxWidth: "1200px",
          padding: "1rem",
          backgroundColor: "#ffffff",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
          borderRadius: "10px",
        }}
      >
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <img
            src={ResetPasswordGif}
            alt="Reset Password"
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "2rem",
          }}
        >
          <h2
            style={{
              fontSize: "2.3rem",
              color: "#112D32",
              marginBottom: "2rem",
              marginTop: "-4rem",
              borderBottom: "5px solid #112D32",
              paddingBottom: "0.5rem",
            }}
          >
            Reset Password
          </h2>
          <form
            noValidate // Disable browser's native validation
            style={{
              width: "100%",
              maxWidth: "300px",
              display: "flex",
              flexDirection: "column",
            }}
            onSubmit={handleSubmit(onSubmit, onError)} // Handle errors explicitly
          >
            <div
              style={{
                position: "relative",
                marginBottom: "1.5rem",
                width: "100%",
              }}
            >
              <label
                htmlFor="newPassword"
                style={{
                  fontSize: "1.2rem",
                  color: "#112D32",
                  marginTop: "2rem",
                  marginBottom: "0.5rem",
                  display: "block",
                }}
              ></label>
              <input
                {...register("password")}
                type="password"
                id="newPassword"
                placeholder="New Password"
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  border: "1px solid #ccc",
                  borderRadius: "5px",
                  fontSize: "1rem",
                }}
              />
              {errors.password && (
                <span style={{ color: "red", fontSize: "0.9rem" }}>
                  {errors.password.message}
                </span>
              )}
            </div>
            <div
              style={{
                position: "relative",
                marginBottom: "1.5rem",
                width: "100%",
              }}
            >
              <label
                htmlFor="confirmPassword"
                style={{
                  fontSize: "1.2rem",
                  color: "#112D32",
                  marginBottom: "0.5rem",
                  display: "block",
                }}
              ></label>
              <input
                {...register("confirmPassword")}
                type="password"
                id="confirmPassword"
                placeholder="Confirm New Password"
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  border: "1px solid #ccc",
                  borderRadius: "5px",
                  fontSize: "1rem",
                }}
              />
              {errors.confirmPassword && (
                <span style={{ color: "red", fontSize: "0.9rem" }}>
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "0.75rem",
                backgroundColor: "#112D32",
                color: "#ffffff",
                border: "none",
                borderRadius: "5px",
                fontSize: "1rem",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Reset Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;