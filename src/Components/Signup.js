import React from "react";
import signupimage from "../assets/signup.png"
import "./Signup.css"; 
import { useNavigate } from "react-router-dom";
function Signup(){
    const navigate=useNavigate();
    function signupsubmission(){
        navigate("/login");
    }
    return(
        <div className="signup-container">
            <div>
                <div>
                <p>Join the millions learning to code with StudyNotion for free</p>
                 <p>Build skills for today, tommorrow, and beyond.</p>
                <p>Education to future-proof your career</p>
                </div>
                <form action={signupsubmission}>
                    <div> Student or Instructor</div>
                    <div>
                        <div>
                            <label >First Name*</label>
                            <input id="" type="text" placeholder="Enter your first name" />
                        </div>
                        <div>
                            <label >Last Name*</label>
                            <input id="" type="text" placeholder="Enter your Last name" />
                        </div>
                    </div>
                    <div>
                        <label >Email Address*</label>
                            <input id="" type="email" placeholder="Enter your Last name" />
                    </div>
                    <div>
                        <div>
                            <label >Create Password*</label>
                            <input id="" type="passwod" placeholder="Enter your first name" />
                        </div>
                        <div>
                            <label >Confirm password*</label>
                            <input id="" type="password" placeholder="Enter your Last name" />
                        </div>
                </div>
                <div>
                    <button type="submit" >Sign Up</button>
                </div>
                </form>
            </div>
            <div>
                <img src={signupimage} alt="signup" />
            </div>
        </div>
    )
}
export default Signup;