import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileLines, faClock, faBullseye } from '@fortawesome/free-solid-svg-icons';

const LoggedSessionCard = ({ sessionName, duration, focusScore, documentId }) => {
  // Convert focusScore to 0-10 scale
  const scaledScore = Math.min(Math.round((focusScore / 10) * 10) / 1, 10);

  return (
    <div className="card">
      <div className="grid-layout">
        {/* Session Name - Left */}
        <div className="name-section">
          <FontAwesomeIcon icon={faFileLines} className="icon" />
          <span className="name-text">{sessionName}</span>
        </div>
        
        {/* Time - Center */}
        <div className="time-section">
          <div className="time-content">
            <FontAwesomeIcon icon={faClock} className="icon clock-icon" />
            <span className="time-text">Duration: <span className="time-value">{duration}</span></span>
          </div>
        </div>
        
        {/* Focus Score - Right */}
        <div className="score-section">
          <FontAwesomeIcon icon={faBullseye} className="icon" />
          <span>{scaledScore}</span>
        </div>
      </div>

      <style jsx>{`
        .card {
          width: 90%;
          background: #fff;
          padding: 18px 20px;
          margin: 18px auto;
          border-radius: 12px;
          box-shadow: 0px 4px 15px rgba(0,0,0,0.06);
        }
        
        .grid-layout {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 20px;
        }
        
        .name-section {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }
        
        .time-section {
          display: flex;
          justify-content: center;
        }
        
        .time-content {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .time-text {
          white-space: nowrap;
        }
        
        .time-value {
          display: inline-block;
          min-width: 95px;
          text-align: left;
        }
        
        .score-section {
          display: flex;
          align-items: center;
          gap: 10px;
          justify-content: flex-end;
        }
        
        .name-text {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        span {
          font-size: 16px;
          color: #302640;
          font-family: "Roboto", sans-serif;
        }
        
        @media (max-width: 768px) {
          .grid-layout {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          
          .time-section {
            justify-content: flex-start;
          }
          
          .score-section {
            justify-content: flex-start;
          }
          
          .name-text {
            white-space: normal;
          }
        }
      `}</style>

      <style jsx global>{`
        .card .icon {
          color: #292875;
          width: 18px;
          flex-shrink: 0;
        }
      `}</style>
    </div>
  );
};

export default LoggedSessionCard;
