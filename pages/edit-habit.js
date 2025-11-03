import EmptyPageLayout from "../components/EmptyPageLayout";
import CreateEditHabit from "../components/CreateEditHabit";
import React from "react";

export default function Create() {
    return (
        <EmptyPageLayout>
            <CreateEditHabit 
                title="Edit Habit"
                habit_name="Sample Habit"
                description="This is a sample habit description."
                notes="These are some sample notes."
                current_cycle="weekly"
                progress="5"
            />
        </EmptyPageLayout>
    );
}
