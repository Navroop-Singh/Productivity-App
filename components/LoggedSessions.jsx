import React from 'react';
import LoggedSessionCard from './LoggedSessionCard';
import EditSession from './EditSession';
import StartSession from './StartSession';

const LoggedSessions = () => {
  const mockData = [
    { sessionName: "Project Workflow Meeting", duration: "2hrs 45 mins", focusScore: 8 },
    { sessionName: "Personal Study", duration: "38 mins", focusScore: 9 },
    { sessionName: "Maybe Working Time", duration: "6hrs 54 mins", focusScore: 1 },
  ];

  return (
    <div className="container">
      <div className='heading-container'>
        <div className='heading'>
          <h1>Logged Sessions</h1>
        </div>
        <div className='start-session-wrapper'>
          <StartSession/> 
        </div>
      </div>

      {mockData.map((session, index) => (
        <div key={index} className="session-row">
          <LoggedSessionCard
            sessionName={session.sessionName}
            duration={session.duration}
            focusScore={session.focusScore}
          />
          <EditSession />
        </div>
      ))}

      <style jsx>{`
        .container {
          width: 100%;
          /* REMOVED: min-height: 100vh and background (inherited from parent) */
        }

        .heading-container {
          display: flex;
          align-items: flex-start; 
          justify-content: space-between;
          margin-bottom: 10px;
          position: relative;
        }

        .heading {
          margin-top: 30px;
          margin-left: 30px;
        }

        .heading h1 {
          color: #292875;
          font-family: "Roboto", sans-serif;
          font-size: 24px;
          font-weight: bold; 
          margin: 0;
          line-height: 1;
          padding-bottom: 20px;
        }

        .start-session-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 30px; 
        }

        .session-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-left: 18px;
          margin-bottom: 10px;
        }
      `}</style>
    </div>
  );
};

export default LoggedSessions;