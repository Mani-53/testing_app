import React, { use } from "react";
import { useEffect } from "react";
import * as Yup from "yup";
import { NavLink } from "react-router-dom";
import { useFormik } from "formik";
import './Register.css'
import { useRegisterUserMutation } from "../services/register";
function Register() {

    var [user, setUser] = React.useState('');
    var [add] = useRegisterUserMutation()
    var validationSchema = Yup.object({
        name: Yup.string().required("Name is required"),
        email: Yup.string().email("Invalid email format").required("Email is required"),
        phone: Yup.string().matches(/^[0-9]{10}$/, "Invalid phone number format").required("Phone number is required"),
        password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
        confirmpassword: Yup.string().oneOf([Yup.ref('password'), null], "Passwords must match").required("Confirm Password is required"),
        shop: Yup.string().when("$user", {
            is: () => user === "vendor",
            then: (schema) => schema.required("Shop name is required for vendors"),
            otherwise: (schema) => schema.notRequired()
        })
    })
    var usertype = useFormik({
        initialValues: {
            name: "",
            email: "",
            phone: "",
            shop: "",
            password: "",
            confirmpassword: "",
        },
        validationSchema: validationSchema,
        context: { user },
        onSubmit: (values) => {
            console.log(values)
            add(usertype)
        }
    })
    useEffect(() => {
        usertype.validateForm();
    }, [user])
    return (
        <div className="maindiv">
            <div className="left">
                <h4>✦ FitCraft</h4>
                <h2>Begin Your Journey</h2>
                <h5>Clothing crafted exactly to your measurements.</h5>
                <ul className="ul">
                    <li> Free alteration guarantee</li>
                    <li> Precision fit formula</li>
                    <li> Master-crafted garments</li>
                    <li> Track production live</li>
                </ul>
            </div>
            <div className="right">
                <p>← Back to Home</p>
                <h2>Create Account</h2>
                <p>Join thousands of satisfied customers</p>
                <div className="paras"><p onClick={() => { setUser("customer") }} className={user === "customer" ? "active" : ""} ><i className="bi bi-person-fill"></i>Customer</p><p onClick={() => { setUser("vendor") }} className={user === "customer" ? "active" : ""}><i className="bi bi-database-fill"></i>Vendor/Tailor</p></div>
                <form onSubmit={usertype.handleSubmit}>
                    <div className="formdiv">
                        <label htmlFor="name">Full Name *</label><br />
                        <input type="text" required placeholder="Reddy" name="name" onChange={usertype.handleChange} />
                        <br />

                        <label htmlFor="email">Email Address *</label><br />
                        <input type="email" required placeholder="reddy@gmail.com" name="email" onChange={usertype.handleChange} /><br />




                        <label htmlFor="phone">Phone Number *</label><br />
                        <input type="tel" required placeholder="+91 96xxxxxx46" name="phone" onChange={usertype.handleChange} /><br />

                        {user === "vendor" &&
                            <><label htmlFor="shop-name">Shop Name *</label><br />
                                <input type="text" placeholder="Satheesh Extra-ordinary Tailors" name="shop" onChange={usertype.handleChange} /><br />
                            </>
                        }
                        <label htmlFor="password">Password *</label><br />
                        <input type="password" required placeholder="Min 6 characters" name="password" onChange={usertype.handleChange} /><br />

                        <label htmlFor="confirmpassword">Confirm Password *</label><br />
                        <input type="password" required placeholder="Repeat password" name="confirmpassword" onChange={usertype.handleChange} /><br />
                    </div>

                    <button type="submit">Create account</button>
                </form>
                <div style={{ width: "70%" }}> <p style={{ textAlign: "center" }}>Already have an account? <NavLink to={'/login'} id="navlink">Sign in →</NavLink></p></div>
            </div>
        </div >
    )
}
export default Register