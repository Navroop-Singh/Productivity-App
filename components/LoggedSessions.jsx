import React, { useEffect } from 'react';
import LoggedSessionCard from './LoggedSessionCard';
import EditSession from './EditSession';
import StartSession from './StartSession';

const LoggedSessions = () => {
  const mockData = [
    { sessionName: "Project Workflow Meeting", duration: "2hrs 45 mins", focusScore: 8 },
    { sessionName: "Personal Study", duration: "38 mins", focusScore: 9 },
    { sessionName: "Maybe Working Time", duration: "6hrs 54 mins", focusScore: 1 },
  ];

  const [sessions, setSessions] = React.useState([]);

  useEffect(() => {
        const loadSessions = async () => {
            try {
                const token = localStorage.getItem("jwt");
                const userDocumentId = localStorage.getItem("userDocumentId");
  
                if (!token || !userDocumentId) {
                    console.error("Missing auth token or userDocumentId");
                    return;
                }
  
                const res = await fetch(`/api/worksession?userDocumentId=${userDocumentId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
  
                if (!res.ok) throw new Error("Failed to fetch work sessions");
                const json = await res.json();
  
                // Strapi returns data in array format
                const entries = Array.isArray(json.data) ? json.data : [];
  
                const formatted = entries.map((session) => ({
                    documentId: session.documentId,
                    sessionName: session.sessionName,
                    duration: session.duration,
                    focusScore: session.focusScore || 0,
                    completed: session.completed || false,
                }));
  
                setSessions(formatted);
            } catch (err) 
            {
              console.error("Error fetching work sessions:", err);
            }
        };
  
        loadSessions();
    }, []);

    // filter the sessions into completed and incomplete sessions
    const completedSessions = sessions.filter(session => session.completed);
    const incompleteSessions = sessions.filter(session => !session.completed);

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

      {/* Incomplete Sessions Section */}
      <h2 className="section-title">Incomplete Sessions</h2>
      {incompleteSessions.length === 0 && (
        <p className="empty-msg">No incomplete sessions.</p>
      )}
      {incompleteSessions.map((session, index) => (
        <div key={index} className="session-row">
          <LoggedSessionCard
            sessionName={session.sessionName}
            duration={session.duration}
            focusScore={session.focusScore}
            documentId={session.documentId}
          />
          <EditSession />
        </div>
      ))}

      {/* Completed Sessions Section */}
      <h2 className="section-title">Completed Sessions</h2>
      {completedSessions.length === 0 && (
        <p className="empty-msg">No completed sessions yet.</p>
      )}
      {completedSessions.map((session, index) => (
        <div key={index} className="session-row">
          <LoggedSessionCard
            sessionName={session.sessionName}
            duration={session.duration}
            focusScore={session.focusScore}
            documentId={session.documentId}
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

        .section-title {
          margin-left: 30px;
          margin-top: 25px;
          font-size: 20px;
          font-weight: bold;
          color: #292875;
        }
        .empty-msg {
          margin-left: 30px;
          font-size: 14px;
          color: #444;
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