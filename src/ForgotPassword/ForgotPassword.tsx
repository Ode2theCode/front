import React from "react";
import { Link } from "react-router-dom";
//import ResetPasswordGif from "/home/saba/Git/Front-End/ode2dcode/src/gift/R.gif";
// import Header from "/home/saba/Git/Front-End/ode2dcode/src/components/header.tsx";

const ResetPasswordPage: React.FC = () => {
  return (
    <div style={{ height: "100vh", width: "100vw", fontFamily: "Arial, sans-serif", backgroundColor: "#f4f4f9", overflow: "hidden" }}>
      {/* <Header /> */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between", 
          height: "100%", 
          marginTop: "80px", 
          padding: "0 50px", 
        }}
      >
        <div style={{ flex: 1,marginTop: "-7rem", display: "flex", justifyContent: "flex-start" }}>
          <img src={ResetPasswordGif} alt="Reset Password" style={{ maxWidth: "100%", height: "auto" }} />
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            padding: "2rem",
            paddingRight: "10rem", 
            marginTop: "-7rem",
          }}
        >
          <h2
            style={{
              fontSize: "2.3rem",
              color: "#112D32",
              marginBottom: "13rem",
            }}
          >
            Reset Password
          </h2>
          <form
            style={{
              width: "100%",
              maxWidth: "300px",
              display: "flex",
              flexDirection: "column",
              marginTop: "-6rem",
              alignItems: "flex-end", 
            }}
          >
            <div
              style={{
                position: "relative",
                marginBottom: "2.5rem",
                width: "100%",
              }}
            >
              <label
                htmlFor="newPassword"
                style={{
                  fontSize: "1.2rem",
                  color: "#112D32",
                  marginBottom: "0.1rem",
                  display: "block",
                  textAlign: "left",
                }}
              >
                New Password
              </label>
              <input
                type="password"
                id="newPassword"
                placeholder="New Password"
                style={{
                  marginBottom:"1.5rem",
                  width: "100%",
                  padding: "0.5rem 0",
                  border: "none",
                  borderBottom: "2px solid #112D32",
                  fontSize: "0.9rem",
                  backgroundColor: "transparent",
                  outline: "none",
                  textAlign: "left",
                  color: "black",
                }}
              />
            </div>
            <div
              style={{
                position: "relative",
                marginBottom: "2.5rem",
                width: "100%",
              }}
            >
              <label
                htmlFor="confirmPassword"
                style={{
                  fontSize: "1.2rem",
                  color: "#112D32",
                  marginBottom: "0.1rem",
                  display: "block",
                  textAlign: "left",
                }}
              >
                Confirm New Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                placeholder="Confirm New Password"
                style={{
                  width: "100%",
                  padding: "0.5rem 0",
                  border: "none",
                  borderBottom: "2px solid #112D32",
                  fontSize: "0.9rem",
                  backgroundColor: "transparent",
                  outline: "none",
                  textAlign: "left",
                  color: "black",
                }}
              />
            </div>
          </form>
          <p
            style={{
              fontSize: "0.9rem",
              color: "#112D32",
              marginTop: "-1.4rem",
              textAlign: "left",
            }}
          >
            Remembered your password?{" "}
            <Link
              to="/login"
              style={{
                color: "#112D32",
                fontWeight: "bold",
                textDecoration: "none",
                
              }}
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
