import React, { useState }from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faLock } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/router";


const Login = () => {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMessage("");

        try {
            const res = await fetch("/api/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    action: "login",
                    identifier,
                    password,
                }),
            });

            const data = await res.json();

            if(!res.ok) {
                const msg = data?.error?.error?.message ||
                    data?.error?.message ||
                    "Login failed. Please try again.";
                
                setErrorMessage(msg);
                setLoading(false);
                return;
            }


            // store user + token in local storage
            localStorage.setItem("jwt", data.jwt);
            localStorage.setItem("user", JSON.stringify(data.user));
            localStorage.setItem("token", data.jwt);                    // used by /statistics and CreateEditTask
            localStorage.setItem("userDocumentId", data.user.id.toString()); // must be the numeric Strapi user id

            router.push("/task-dashboard");
        }
        catch (error) {
            console.error("Login error:", error);
            setErrorMessage("An unexpected error occurred. Please try again.");
        }

        setLoading(false);
    };

    return (
        <div className="login-container">
            <div className="title">Welcome Back</div>
            <div className="subtitle">Sign in to continue your Productivity Journey!</div>
            <form className="login-form" onSubmit={handleSubmit}>

                {/* Username */}
                <div className="input-field-title">Username</div>
                <div className="input-icon-wrapper">
                    <FontAwesomeIcon icon={faUser} className="input-icon" />
                    <input 
                        type="text" 
                        placeholder="Username" 
                        className="input-field" 
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                    />
                </div>
                
                    
                {/* Password */}
                <div className="input-field-title">Password</div>
                <div className="input-icon-wrapper">
                    <FontAwesomeIcon icon={faLock} className="input-icon" />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        className="input-field" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                {errorMessage && (
                    <div style={{ color: "red", fontSize: 13, marginBottom: 10 }}>
                        {errorMessage}
                    </div>
                )}

                <div className="input-field-footer">Must be at least 8 characters</div>

                <div className="checkbox-container">
                    <div className="checkbox-left">
                        <input type="checkbox" className="checkbox-field" />
                        <label className="checkbox-label">Remember me</label>
                    </div>

                    <a href="/forgot-password" className="link">Forgot Password?</a>
                </div>

                <button type="submit" className="login-button" disabled={loading}>
                    {loading ? "Signing In..." : "Sign In"}
                </button>
            </form>
            <div className="login-redirect">
                Don't have an account? <a href="/register" className="link">Sign Up</a>
            </div>

            <style jsx>{`
                .login-container {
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
                .login-form {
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
                    padding: 10px 0;
                    background-color: transparent;
                    color: #333;
                }

                .input-field-footer {
                    font-size: 12px;
                    color: #999;
                    margin-top: -10px;
                    margin-bottom: 15px;
                }
                .checkbox-container{
                    display: flex;
                    align-items: center;
                    margin-bottom: 20px;
                    justify-content: space-between;
                    font-size: 12px;
                }
                .checkbox-left {
                    display: flex;
                    align-items: center;
                    font-size: 12px;
                    color: #333;
                }
                .checkbox-field {
                    margin-right: 10px;
                }
                .checkbox-label {
                    font-size: 12px;
                    color: #333;
                }
                .login-button {
                    padding: 10px;
                    background-color: #2b7fff;
                    color: white;
                    border: none;
                    border-radius: 4px;
                    font-size: 16px;
                    cursor: pointer;
                }
                .login-button:hover {
                    background-color: #3e8afdff;
                }
                .login-redirect {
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

export default Login;