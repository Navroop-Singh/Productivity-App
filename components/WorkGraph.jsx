import React from 'react';
import BarWorkChart from './BarWorkChart';
import LineWorkChart from './LineWorkChart';

const WorkGraph = () => {
  const durationData = [5, 3, 7, 1, 2, 6, 1];
  const focusScoreData = [5, 3, 7, 1, 2, 6, 1];

  return (
    <div className="work-session-timeline">
      <div className="main-container">
        <div className="heading">
          <h1>Work Session Timeline</h1>
        </div>
        
        <div className="charts-grid">
          <BarWorkChart data={durationData} />
          <LineWorkChart data={focusScoreData} />
        </div>
      </div>

      <style jsx>{`
        .work-session-timeline {
          width: 100%;
          /* REMOVED: min-height: 100vh and padding */
        }
        
        .main-container {
          background: #fff; 
          border-radius: 12px;
          box-shadow: 0px 4px 15px rgba(0,0,0,0.06);
          padding: 30px;
          width: 100%;
        }
        
        .heading {
          text-align: center;
          margin-bottom: 30px;
        }

        .heading h1 {
          color: #292875;
          font-family: "Roboto", sans-serif;
          font-size: 22px;
          font-weight: bold;
        }
        
        .charts-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 30px;
        }
        
        @media (min-width: 1024px) {
          .charts-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default WorkGraph;