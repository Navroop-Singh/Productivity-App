import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSquareCheck, faCircleXmark } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/router";

const StartSession = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionName, setSessionName] = useState("");
  const [sessionLength, setSessionLength] = useState("");

  
  const router = useRouter();

  const handleSubmit = async () => {

    // need to work on post request and when create new session the time needs to get to timer component and route to that page
    if (!sessionName || !sessionLength) {
      alert("Please fill in all fields.");
      return;
    }
    if (!isValidTimeFormat(sessionLength)) {
      alert("Session length must be in HH:MM:SS format (e.g., 01:25:00)");
      return;
    }
    
    try {
      const token = localStorage.getItem("jwt");
      const userDocumentId = localStorage.getItem("userDocumentId");
      if (!token || !userDocumentId) {
        console.log("Missing auth token or userDocumentId");
        return;
      }

      const res = await fetch("/api/worksession", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          session_name: sessionName,
          duration: sessionLength,
          userDocumentId,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to create work session");
      }

      const data = await res.json();
      console.log("Work session created:", data);
      setIsOpen(false);
      
      // take the params using the query into the timer page
      router.push({
        pathname: "/work-sessions-timer",
        query: {
          name: sessionName,
          duration: sessionLength,
        }
      })

    } catch (error) {
      console.error("Error creating work session:", error);
    }
  };

  const isValidTimeFormat = (time_str) => {
    const regex = /^\d{2}:\d{2}:\d{2}$/;
    return regex.test(time_str);
  };

  return (
    <>
      <button className="open-button" onClick={() => setIsOpen(true)}>
        Start Session
      </button>

      {isOpen && (
        <div className="overlay" onClick={() => setIsOpen(false)}>
          <div className="container" onClick={(e) => e.stopPropagation()}>
            <div className="heading">
              <h1>Start Session</h1>
            </div>

            <div className="session">
              <div className="session-name">
                <input
                  type="text"
                  placeholder="Enter Session Name"
                  className="session-input"
                  value={sessionName}
                  onChange={(e) => setSessionName(e.target.value)}
                />
              </div>

              <div className="session-length">
                <input
                  type="text"
                  placeholder="Enter Session Length (Ex: 01:25:00)"
                  className="session-input"
                  value={sessionLength}
                  onChange={(e) =>  setSessionLength(e.target.value)}
                />
              </div>

              <div className="footer">
                <button className="save-button" onClick={handleSubmit}>
                  <FontAwesomeIcon icon={faSquareCheck} className="icon" /> Save
                </button>
                <button
                  className="cancel-button"
                  onClick={() => setIsOpen(false)}
                >
                  <FontAwesomeIcon icon={faCircleXmark} className="icon" /> Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .open-button {
          padding: 12px 20px;
          font-size: 16px;
          font-weight: 600;
          border-radius: 30px;
          background-color: #9C89B8;
          color: white;
          border: none;
          cursor: pointer;
        
        }

        .open-button:hover {
          background-color: #836FA3;
        }

        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .container {
          width: 400px;
          background-color: #ffffff;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          display: flex;
          flex-direction: column;
          z-index: 1001;
        }

        .heading h1 {
          font-size: 24px;
          color: #000000;
          font-weight: bold;
          margin-bottom: 25px;
          text-align: center;
        }

        .session {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .session-input::placeholder {
          color: black;
          opacity: 1;
        }

        .session-input {
          width: 100%;
          padding: 12px 15px;
          border: 1px solid #ccc;
          background-color: white;
          color: #000000;
          border-radius: 8px;
          box-sizing: border-box;
          font-size: 16px;
        }

        .footer {
          display: flex;
          justify-content: center;
          gap: 40px;
          margin-top: 25px;
        }

        .save-button,
        .cancel-button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          font-size: 16px;
          font-weight: 600;
          color: white;
          padding: 12px 20px;
          cursor: pointer;
          border-radius: 8px;
          transition: 0.2s ease-in-out;
          border: none;
        }

        .save-button {
          background-color: #2b7fff;
        }

        .cancel-button {
          background-color: #6d6d6d;
        }

        .save-button:hover {
          background-color: #0056b3;
        }

        .cancel-button:hover {
          background-color: #8d8d8d;
        }

        .icon {
          font-size: 18px;
        }
      `}</style>
    </>
  );
};

export default StartSession;
