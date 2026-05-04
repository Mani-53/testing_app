import React from "react";
import { NavLink } from "react-router-dom";
function Nav() {
    return (
        <div>
            <ul>
                <li><NavLink to='/login'>Login</NavLink></li>
                <li><NavLink to='/register'>Register</NavLink></li>
            </ul>
        </div>
    )
}
export default Nav;