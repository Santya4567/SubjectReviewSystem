
import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const TrainerLogin = () => {
  const navigate = useNavigate();
  const [login, setlogin] = useState({
    email: "",
    password: "",
  });

  function submithandle(e) {
    e.preventDefault();

    axios.get("http://localhost:5000/trainer").then((res) => {
      let alldata = res.data;

      let found = alldata.find(
        (v) => v.email === login.email && v.password === login.password
      );

      if (found) {
        toast.success("Login Successful!");
        sessionStorage.setItem("isTrainer", "true");
        setTimeout(() => {
          navigate("/datahome");
        }, 2000);
      } else {
        toast.error("Invalid Email or Password!");
      }
    });
  }

  return (
    <>
      <ToastContainer position="top-right" />

      {/* Bootstrap */}
      {/* <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
      /> */}

      <div
        className="container d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="card shadow-lg p-4" style={{ width: "380px" }}>
          <h2 className="text-center mb-4  fw-bold">
            Trainer Login
          </h2>

          <form onSubmit={submithandle}>
            {/* Email */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className="form-control"
                value={login.email}
                placeholder="Enter your email"
                required
                onChange={(e) => setlogin({ ...login, email: e.target.value })}
              />
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label fw-semibold">Password</label>
              <input
                type="password"
                className="form-control"
                value={login.password}
                placeholder="Enter your password"
                required
                onChange={(e) =>
                  setlogin({ ...login, password: e.target.value })
                }
              />
            </div>

            {/* Buttons */}
            <div className="d-flex justify-content-between mt-4">
              <button
                type="submit"
                className="btn btn-success me-2 ms-4"
                style={{ width: "48%", height: "20%",  marginTop: "19px"}}
               
              >
                Login
              </button>

              <Link
                to="/"
                className="btn btn-primary"
                style={{ width: "48%" }}
              >
                Back
              </Link>
            </div>

            {/* Register link */}
            <p className="text-center mt-3">
              Don't have an account?{" "}
              <Link
                to="/TrainerRegistration"
                className="text-primary fw-bold"
              >
                Register
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default TrainerLogin;


