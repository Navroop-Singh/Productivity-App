import EmptyPageLayout from "../components/EmptyPageLayout";
import CreateEditTask from "../components/CreateEditTask";
import React from "react";

export default function Create() {
    return (
        <EmptyPageLayout>
            <CreateEditTask 
                title="Edit Task"
                task_name="Sample Task"
                description="This is a sample task description."
                notes="These are some sample notes."
                current_status="in-progress"
                date="2025-12-25"
            />
        </EmptyPageLayout>
    );
}
