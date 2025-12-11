import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faEnvelope, faLock, faIdBadge } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/router";

const SignUp = () => {
    const router = useRouter();

    // states for the forms
    const [fullName, setFullName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [agreeTerms, setAgreeTerms] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!agreeTerms) {
            setError("You must agree to the terms and privacy policy");
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters long");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        setLoading(true);
        setError("");

        try {
            // first try to register a new user
            const res = await fetch("/api/auth", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    action: "register",
                    username,
                    email,
                    password,
                }),
            });

            const data = await res.json();
            console.log("Signup response data:", data);

            if (!res.ok) {
                // If Strapi provides a detailed error message, show it
                const message =
                    data?.error?.message || 
                    data?.message || 
                    JSON.stringify(data?.error) || 
                    "Failed to register";

                setError(message);
                setLoading(false);
                return;
            } 
            
            // grab the full name to store in user profile
            const { jwt, user } = data;

            if(!jwt || !user?.documentId) {
                setError("Failed to get user credentials");
                setLoading(false);
                return;
            }

            localStorage.setItem("jwt", jwt);
            localStorage.setItem("userDocumentId", user.documentId);
            // localStorage.setItem("userId", user.id);

            // make the user profile
            const profileRes = await fetch("/api/userprofile", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    jwt,
                    userDocumentId: user.documentId,                    
                    fullname: fullName,
                }),
            });

            const profileData = await profileRes.json();
            console.log("Profile creation response:", profileData);

            if (!profileRes.ok) {
                console.log("Profile error:", profileData);
                setError("Failed to create user profile");
                setLoading(false);
                return;
            }

            router.push("/login");
        } 
        catch (err) {
            console.error("Signup error:", err);
            setError("Something went wrong. Please try again.");
        } 

        setLoading(false);
    };



    return (
        <div className="signup-container">
            <div className="title">Join Pancake Productivity</div>
            <div className="subtitle">Create your account to start managing your tasks effectively!</div>
            
            
            <form className="signup-form" onSubmit={handleSubmit}>
                {/* Fullname */}
                <div className="input-field-title">Full Name</div>
                <div className="input-icon-wrapper">
                <FontAwesomeIcon icon={faIdBadge} className="input-icon" />
                <input
                    type="text"
                    placeholder="Full Name"
                    className="input-field"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                />
                </div>

                {/* Username */}
                <div className="input-field-title">Username</div>
                <div className="input-icon-wrapper">
                <FontAwesomeIcon icon={faUser} className="input-icon" />
                <input
                    type="text"
                    placeholder="Username"
                    className="input-field"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
                </div>
                
                {/* Email Address */}
                <div className="input-field-title">Email</div>
                        <div className="input-icon-wrapper">
                        <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
                        <input
                            type="email"
                            placeholder="Email"
                            className="input-field"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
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
                    required
                />
                </div>
                <div className="input-field-footer">Must be at least 8 characters</div>

                {/* Confirm Password */}
                <div className="input-field-title">Confirm Password</div>
                <div className="input-icon-wrapper">
                <FontAwesomeIcon icon={faLock} className="input-icon" />
                <input
                    type="password"
                    placeholder="Confirm Password"
                    className="input-field"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />
                </div>

                {/* Terms */}
                <div className="checkbox-container">
                    <input
                        type="checkbox"
                        className="checkbox-field"
                        checked={agreeTerms}
                        onChange={(e) => setAgreeTerms(e.target.checked)}
                    />
                    <label className="checkbox-label">
                        I agree to the <a href="/terms-of-service" className="link">Terms of Service</a> and <a href="/privacy-policy" className="link">Privacy Policy</a>
                    </label>
                </div>

                {error && (
                    <div style={{ color: "red", fontSize: 13, marginBottom: 10 }}>
                        {error}
                    </div>
                )}

                <button type="submit" className="signup-button" disabled={loading}>
                    {loading ? "Signing Up..." : "Sign Up"}
                </button>
            </form>
            <div className="login-redirect">
                Already have an account? <a href="/login" className="link">Log In</a>
            </div>

            <style jsx>{`
                .signup-container {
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
                .signup-form {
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
                }
                .checkbox-field {
                    margin-right: 10px;
                }
                .checkbox-label {
                    font-size: 14px;
                    color: #333;
                }
                .signup-button {
                    padding: 10px;
                    background-color: #2b7fff;
                    color: white;
                    border: none;
                    border-radius: 4px;
                    font-size: 16px;
                    cursor: pointer;
                }
                .signup-button:hover {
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

export default SignUp;