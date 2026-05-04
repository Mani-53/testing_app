import React from "react";
import './Login.css'
import { NavLink } from "react-router-dom";
import { useLoginuserMutation } from "../services/login";
import { Formik, useFormik } from "formik";
function Login() {
    const [add] = useLoginuserMutation();
    var user = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        onSubmit: (values) => {
            console.log(values)
            add(user)
        }
    })
    console.log(user.initialValues.email)
    return (
        <div className="login">
            <div className="left">
                <div className="innerleft">
                    <h4>✦ FitCraft</h4>
                    <h2>Welcome Back</h2>
                    <p>Your perfect fit is waiting.</p>
                </div>
                <div className="innerleft2">
                    <i>"Clothes mean nothing until someone lives in them."</i>
                    <p>— Marc Jacobs</p>
                </div>
            </div>
            <div className="right">
                <p>← Back to Home</p>
                <h2>Sign in</h2>
                <form onSubmit={user.handleSubmit}>
                    <div className="formdiv">
                        <label htmlFor="email">E-mail address</label><br />
                        <input type="text" id="email" placeholder="Enter E-mail address" onChange={user.handleChange} /><br />
                        <label htmlFor="password">Password</label><br />
                        <input type="password" id="password" placeholder="Enter Password" onChange={user.handleChange} /><br />
                        <button type="submit">Sign in</button>
                    </div>
                </form>

                <div style={{ position: "relative", top: "70px", textAlign: "center", width: "70%", textDecoration: "none", color: "#0A332D" }}><p>Don't have an account?<NavLink to="/register" style={{ textDecoration: "none" }} id="navlink">Create one →</NavLink></p></div>
            </div>
        </div>
    )
}
export default Login;