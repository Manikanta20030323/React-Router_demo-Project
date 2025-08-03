import React from "react";
import './Navbar.css'; // Ensure you have a CSS file for styling the Navbar
import images from "../assets/Logo.svg";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // Ensure the path is correct based on your project structure
import { set } from "react-hook-form";
function Navbar() {
    const [loginStatus,setLoginStatus] = useState(false); // Example state for login status
    const navigate=useNavigate();
    function loginButtonHandler() {
         setLoginStatus(true); 
        // navigate("/login");
       
    }
    function signupButtonHandler() {
        navigate("/signup")
    }
    return(
        <div className="main-navbar">
            <div className="nav-image-div">
                <img src={images} alt="logo"/>
            </div>

            <div className="nav-links-demo">
                <div className="links-div">Home</div>
                <div className="links-div">About</div>
                <div className="links-div">Contact</div>
            </div>
            {
                loginStatus ? ( <div className="nav-links-auth">
            
                <div className="links-div login-but" onClick={loginButtonHandler}>Log Out</div>
                <div className="links-div sign-but" onClick={signupButtonHandler} >Dashboar</div>
            </div>): ( <div className="nav-links-auth">
                <Link to="/login"> <div className="links-div login-but" onClick={loginButtonHandler}> Login</div></Link>
               
                <div className="links-div sign-but" onClick={signupButtonHandler} >Sign Up</div>
            </div>)
            }
           
        </div>
    )
}
export default Navbar;