import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, resetRedirectHome } from "../../Redux/AuthSlice";

import { BsInstagram } from "react-icons/bs";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import { FiTwitter } from "react-icons/fi";

import "./Login.css";

export default function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoggedIn, redirectHome, status } = useSelector(
    (state) => state.auth
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const validate = () => {
    let errors = {};
    if (!user.email) errors.email = "*Please enter the email";
    if (!user.password) errors.password = "*Please enter the password";
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      dispatch(login(user));
    }
  };

  useEffect(() => {
    if (isLoggedIn && redirectHome) {
      navigate(redirectHome);
      dispatch(resetRedirectHome());
    }
  }, [isLoggedIn, redirectHome, navigate, dispatch]);

  return (
    <section className="Login">
      <div className="container">
        <div className="login-container">
          <h2>Login Form</h2>
          <div className="row justify-content-center align-items-center">

          <form onSubmit={handleSubmit}>
            {/* EMAIL */}
            <div className="form-group text-left">
              <label>
                Email address <span>*</span>
              </label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter Your Email"
                />
              <span className="error">{errors.email}</span>
            </div>

            {/* PASSWORD */}
            <div className="form-group text-left">
              <label>
                Password <span>*</span>
              </label>
              <input
                type="password"
                name="password"
                value={user.password}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter Your Password"
                />
              <span className="error">{errors.password}</span>
            </div>

            {/* BUTTON */}
            <div className="col-lg-12 lbtn">
              <button type="submit" className="btn login-btn">
                {status === "pending" ? "Logging in..." : "Login"}
              </button>
            </div>

            {/* SOCIAL ICONS */}
            <div className="col-lg-12 llogo">
              <BsInstagram size={40} className="icon" />
              <FaGoogle size={40} className="icon" />
              <FaFacebookF size={40} className="icon" />
              <FiTwitter size={40} className="icon" />
            </div>

            {/* REGISTER LINK */}
            <Link to="/register">
              <p className="rl">New to EventApp? Sign Up</p>
            </Link>
          </form>
                </div>
        </div>
      </div>
    </section>
  );
}
