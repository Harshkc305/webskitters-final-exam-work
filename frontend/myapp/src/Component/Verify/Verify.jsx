import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, NavLink } from "react-router-dom";
import { verifyemail, resetRedirectVerify } from "../../Redux/AuthSlice";

import { BsInstagram } from "react-icons/bs";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import { FiTwitter } from "react-icons/fi";


export default function Verify() {
  const [user, setUser] = useState({
    email: "",
    otp: "",
  });

  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isVerified, redirectLogin, status } = useSelector(
    (state) => state.auth
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const validate = () => {
    let errors = {};
    if (!user.email) errors.email = "*Email is required";
    if (!user.otp) errors.otp = "*OTP is required";
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      dispatch(verifyemail(user));
    }
  };

  useEffect(() => {
    if (isVerified && redirectLogin) {
      navigate(redirectLogin);
      dispatch(resetRedirectVerify());
    }
  }, [isVerified, redirectLogin, navigate, dispatch]);

  return (
    <section className="registration">
      <div className="container">
        <div className="registration-container">
          <h2>Verify Email</h2>

          <form onSubmit={handleSubmit}>
            {/* EMAIL */}
            <div className="form-group text-left">
              <label>
                Email <span>*</span>
              </label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter Email"
                value={user.email}
                onChange={handleChange}
              />
              <span className="error">{errors.email}</span>
            </div>

            {/* OTP */}
            <div className="form-group text-left">
              <label>
                OTP <span>*</span>
              </label>
              <input
                type="text"
                name="otp"
                className="form-control"
                placeholder="Enter OTP"
                value={user.otp}
                onChange={handleChange}
              />
              <span className="error">{errors.otp}</span>
            </div>

            {/* BUTTON */}
            <div className="col-lg-12 rbtn">
              <button type="submit" className="btn registration-btn">
                {status === "pending" ? "Verifying..." : "Verify"}
              </button>
            </div>

            {/* SOCIAL ICONS */}
            <div className="col-lg-12 rlogo">
              <BsInstagram size={40} className="icon" />
              <FaGoogle size={40} className="icon" />
              <FaFacebookF size={40} className="icon" />
              <FiTwitter size={40} className="icon" />
            </div>

            {/* LOGIN LINK */}
            <div className="col-lg-12 nv">
              <NavLink to="/login">
                <p className="rl">Back to Login</p>
              </NavLink>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
