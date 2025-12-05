// edit-task.js
import EmptyPageLayout from "../../components/EmptyPageLayout";
import CreateEditTask from "../../components/CreateEditTask";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function EditTaskPage() {
    const router = useRouter();
    const { documentId } = router.query;
    const [task, setTask] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!documentId) return; // wait for router query

        const loadTask = async () => {
            try {
                const token = localStorage.getItem("jwt");
                const userDocumentId = localStorage.getItem("userDocumentId");

                if (!token || !userDocumentId) {
                    console.error("No authentication token or userDocumentId found");
                    return;
                }

                const res = await fetch(`/api/tasks?documentId=${documentId}&userDocumentId=${userDocumentId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        }
                    }
                );
                
                if (!res.ok) throw new Error("Failed to fetch task");
                const data = await res.json();

                const formattedTask = {
                    documentId: data.data.documentId,
                    task_name: data.data.taskName,
                    description: data.data.description,
                    notes: data.data.notes,
                    status: data.data.entryStatus,
                    deadline: data.data.deadline,
                };

                setTask(formattedTask);
            } catch (error) {
                console.error("Error fetching task:", error);
            } finally {
                setLoading(false);
            }
        };
        loadTask();
    }, [documentId]);


    if (loading) return <p>Loading task...</p>;
    if (!task) return <p>Task not found</p>;

    return (
        <EmptyPageLayout>
            <CreateEditTask 
                title="Edit Task"
                task_name={task.task_name}
                description={task.description}
                notes={task.notes}
                current_status={task.status}
                date={task.deadline}
                documentId={task.documentId}
            />
        </EmptyPageLayout>
    );
}
