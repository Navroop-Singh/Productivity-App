import React from 'react'
import EmptyPageLayout from '@/components/EmptyPageLayout';
import HabitPageLayout from '@/components/HabitPageLayout';



function dashboard() {
    return (
        <div>
            <EmptyPageLayout /> 
            <HabitPageLayout />
          
            
        </div>
    )
}

export default dashboard