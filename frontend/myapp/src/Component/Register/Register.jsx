import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, NavLink } from "react-router-dom";
import { register } from "../../Redux/AuthSlice";



import "./Register.css";

export default function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
   
    password: "",
   
  });

  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { redirectVerify } = useSelector((state) => state.auth);

   const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({
      ...user,
      [name]: value,
    });
  };

  const validate = () => {
    let errors = {};
    if (!user.name) errors.name = "*Name is required";
    if (!user.email) errors.email = "*Email is required";
    if (!user.password) errors.password = "*Password is required";
    
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

     if (Object.keys(validationErrors).length === 0) {
      dispatch(register(user)); 
    }
  };

  useEffect(() => {
    if (redirectVerify) {
      navigate(redirectVerify);
    }
  }, [redirectVerify, navigate]);

  return (
    <section className="registration">
      <div className="container">
        <div className="registration-container">
          <h2>Registration Page</h2>

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            {/* USERNAME */}
            <div className="form-group text-left">
              <label>
                name <span>*</span>
              </label>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter name"
                value={user.name}
                onChange={handleChange}
              />
              <span className="error">{errors.name}</span>
            </div>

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

            

            {/* PASSWORD */}
            <div className="form-group text-left">
              <label>
                Password <span>*</span>
              </label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Enter Password"
                value={user.password}
                onChange={handleChange}
              />
              <span className="error">{errors.password}</span>
            </div>

           

            {/* BUTTON */}
            <div className="col-lg-12 rbtn">
              <button type="submit" className="btn registration-btn">
                Register
              </button>
            </div>

         

            {/* LOGIN LINK */}
            <div className="col-lg-12 nv">
              <NavLink to="/login">
                <p className="rl">Click To Login</p>
              </NavLink>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
