import EmptyPageLayout from "../components/EmptyPageLayout";
import CreateEditHabit from "../components/CreateEditHabit";
import React from "react";

export default function Create() {
    return (
        <EmptyPageLayout>
            <CreateEditHabit 
                title="Edit Habit"
                habit_name="Sample Habit"
                target="10"
                description="This is a sample habit description."
                current_cycle="Weekly"
                progress="5"
            />
        </EmptyPageLayout>
    );
}
