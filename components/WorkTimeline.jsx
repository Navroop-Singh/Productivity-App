import React from 'react';
import MainNavbar from './MainNavbar';
import WorkGraph from './WorkGraph';
import LoggedSessions from './LoggedSessions';

const WorkTimeline = () => {
  return (
    <div className="worktimeline">
      <div className='navbar'>
        <MainNavbar /> 
      </div>

      <div className='main-content'>
        <div className='graph-section'>
          <WorkGraph />
        </div>

        <div className='sessions-container'>
          <div className='logged-sessions-wrapper'>
            <LoggedSessions/>
          </div>
        </div>
      </div>

      <style jsx>{`
        .worktimeline {
          display: flex;
          min-height: 100vh;
          background-color: #ededed;
        }

        .navbar {
          flex: 0 0 250px;
          background: white;
        }

        .main-content {
          flex: 1;
          padding: 30px;
          display: flex;
          flex-direction: column;
        }

        .graph-section {
          width: 100%;
          margin-bottom: 10px;
        }

        .sessions-container {
          display: flex;
          gap: 30px;
          width: 100%;
          flex: 1;
        }

        .logged-sessions-wrapper {
          flex: 2;
          background: #ededed;
          padding: 0px;
        }

        @media (max-width: 1024px) {
          .worktimeline {
            flex-direction: column;
          }

          .navbar {
            width: 100%;
            flex: 0 0 auto;
          }

          .main-content {
            padding: 20px;
          }

          .sessions-container {
            flex-direction: column;
            gap: 20px;
          }

          .logged-sessions-wrapper {
            width: 100%;
          }
        }

        @media (max-width: 768px) {
          .worktimeline {
            flex-direction: column;
          }

          .navbar {
            width: 100%;
            flex: 0 0 auto;
          }

          .main-content {
            padding: 15px;
          }

          .graph-section {
            margin-bottom: 15px;
          }

          .sessions-container {
            flex-direction: column;
            gap: 15px;
          }

          .logged-sessions-wrapper {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .main-content {
            padding: 10px;
          }

          .graph-section {
            margin-bottom: 10px;
          }

          .sessions-container {
            gap: 10px;
          }
        }
      `}</style>
    </div>
  )
}

export default WorkTimeline;
