// LoggedSessions.jsx (parent component)
import React from 'react';
import LoggedSessionCard from './LoggedSessionCard';
import EditSession from './EditSession';
import StartSession from './StartSession';

const LoggedSessions = () => {
  const mockData = [
    { sessionName: "Project Workflow Meeting", duration: "2hrs 45 mins", focusScore: 87 },
    { sessionName: "Personal Study", duration: "38 mins", focusScore: 92 },
    { sessionName: "Maybe Working Time", duration: "6hrs 54 mins", focusScore: 24 },
  ];

  return (
    <div className="container">
      <div className='heading-container'>
        <div className='heading'>
            <h1> Logged Sessions </h1>
        </div>
        <StartSession/> 
      </div>

      {mockData.map((session, index) => (
        <LoggedSessionCard
          key={index}
          sessionName={session.sessionName}
          duration={session.duration}
          focusScore={session.focusScore}
        />
      ))}

      <style jsx>{`
        .container {
          background: #ededed; /* Overall background color */
          min-height: 100vh;
          padding: 20px 0;
        }

        .heading-container {
            display: flex;
            align-items: flex-start; 
            justify-content: space-between;
            margin-bottom: 0px;
            margin-right: 50px;
        }

        .heading {
          margin-left: 90px;
          margin-top: 50px;
          margin-bottom: 0px; 
        }

        .heading h1 {
          color: #292875;
          font-family: "Roboto", sans-serif;
          font-size: 24px;
          font-weight: bold; 
          margin: 0px;
        }
      `}</style>
    </div>
  );
};

export default LoggedSessions;