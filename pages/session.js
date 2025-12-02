import React from 'react';
// Start Session button
import StartSession from '@/components/StartSession';
// Edit Session button
import EditSession from '@/components/EditSession';
// Bar graph for work 
import BarWorkChart from '@/components/BarWorkChart';
// Logged Sessions 
import LoggedSessionCard from '@/components/LoggedSessionCard';
// Logged Sessions with Start Session button and Edit Session Button 
import LoggedSessions from '@/components/LoggedSessions';
// Line graph for work
import LineWorkChart from '@/components/LineWorkChart';
// Combined both the Bar graph and Line graph into one component 
import WorkGraph from '@/components/WorkGraph';
// The Entire Work Session Page
import WorkTimeline from '@/components/WorkTimeline';
import Home_Navbar from '@/components/Home_Navbar';


const Session = () => {
  return (
    <div>
      <WorkTimeline />  

       
    </div>
  );
};

export default Session;
