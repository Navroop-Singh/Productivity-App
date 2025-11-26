import React from "react";

const StartSession = () => {
  return (
    <>
      <div className="container">
        <div className="content">
          <div className="heading">
            <h1>Start Session</h1>
          </div>

          <div className="session">
            <div className="session-name">
              <input type="text" placeholder="Enter Session Name" className="session-input"/>
            </div>

            <div className="session-length">
              <input
                type="text"
                placeholder="Enter Session Length (Ex: 2 hr)" className="session-input"
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .container {
          display: flex;
          justify-content: flex-start;
          align-items: flex-start;
          background-color: #ededed;
          padding-left: 40px;
          padding-top: 30px;
          height: 100vh;
        }

        .content {
          width: 450px;
          display: flex;
          flex-direction: column; 
        }

        .heading {
          border-radius: 12px;
        }

        .heading h1 {
          font-size: 24px;
          color: #000000;
          font-weight: bold;
          margin-bottom: 30px;
        }

        .session {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .session-input {
          width: 100%;
          padding: 15px 12px;
          border: none;
          border-radius: 5px;
          background-color: white;
          color: #000000;
          box-sizing: border-box; 
        }
      `}</style>
    </>
  );
};

export default StartSession;
