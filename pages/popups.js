import React from 'react';
import ChartPopup from '@/components/ChartPopup';
import ManageWidget from '@/components/ManageWidget';
import HabitPopup from '@/components/HabitPopup';
import FilterDashboard from '@/components/FilterDashboard';

const popups = () => {
  return (
    <div>

        <ChartPopup /> 
        <ManageWidget /> 
        <HabitPopup /> 
        <FilterDashboard /> 
    </div>
  )
}

export default popups