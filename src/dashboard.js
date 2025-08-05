// import React, { useEffect } from "react";
// import { useNavigate } from "react-router-dom";

function Dashboard() {
  // const navigate = useNavigate();

  // useEffect(() => {
  //   // Check if the user is logged in by verifying token presence
  //   const token = localStorage.getItem("token");
  //   if (!token) {
  //     // If no token, redirect to login
  //     navigate("/");
  //   }
  // }, [navigate]);

  return (
    <div style={{ maxWidth: 350, margin: "50px auto", padding: 30, border: "1px solid #ccc", textAlign: "center" }}>
      <h2>Hi, you’re logged in successfully!</h2>
    </div>
  );
}

export default Dashboard;
