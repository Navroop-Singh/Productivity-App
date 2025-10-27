import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";


const ForgotPassword = () => {
  return (
    <div className="forgot-password-container">
        <div className="title">Reset Password</div>
        <div className="subtitle">Enter your email address and we will send you a link to reset your password.</div>
        <form className="forgot-password-form">

            {/* Email */}
            <div className="input-field-title">Email Address</div>
            <div className="input-icon-wrapper">
                <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
                <input type="text" placeholder="your.email@example.com" className="input-field" />
            </div>
            
             

            <button type="submit" className="forgot-password-button">Send Reset Link</button>
        </form>
        <div className="forgot-password-redirect">
            Back to <a href="/sign-in" className="link">Sign In.</a>
        </div>

        <style jsx>{`
            .forgot-password-container {
                max-width: 400px;
                margin: 50px auto;
                padding: 20px;
                border: 1px solid #ddd;
                border-radius: 8px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                font-family: roboto, sans-serif;
            }
            .title {
                font-size: 24px;
                font-weight: bold;
                margin-bottom: 10px;
                text-align: center;
            }
            .subtitle {
                font-size: 14px;
                color: #666;
                margin-bottom: 20px;
                text-align: center;
            }
            .forgot-password-form {
                display: flex;
                flex-direction: column;
            }
            .input-field-title {
                margin-bottom: 5px;
                font-weight: 500;
                font-size: 14px;
            }
            .input-icon-wrapper {
                display: flex;
                align-items: center;
                border: 1px solid #ccc;
                border-radius: 4px;
                background-color: #fff;
                padding: 0 10px;
                margin-bottom: 15px;
            }

            .input-icon {
                color: #999;
                margin-right: 8px;
                font-size: 14px;
            }

            .input-field {
                flex: 1;
                border: none;
                outline: none;
                font-size: 14px;
                padding: 10px 5px;
                background-color: transparent;
                color: #333;
            }

            .input-field-footer {
                font-size: 12px;
                color: #999;
                margin-top: -10px;
                margin-bottom: 15px;
            }
            .forgot-password-button {
                padding: 10px;
                background-color: #2b7fff;
                color: white;
                border: none;
                border-radius: 4px;
                font-size: 16px;
                cursor: pointer;
            }
            .forgot-password-button:hover {
                background-color: #3e8afdff;
            }
            .forgot-password-redirect {
                margin-top: 15px;
                font-size: 14px;
                text-align: center;
            }
            .link {
                color: #007bff;
                text-decoration: none;
            }
            .link:hover {
                text-decoration: underline;
            }
        `}</style>
    </div>
    );
};

export default ForgotPassword;