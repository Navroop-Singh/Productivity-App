import EmptyPageLayout from "../../components/EmptyPageLayout";
import CreateEditHabit from "../../components/CreateEditHabit";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function Create() {
    const router = useRouter();
    const { documentId } = router.query;
    const [habit, setHabit] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!documentId) return; // wait for router query

        const loadHabit = async () => {
            try {
                const token = localStorage.getItem("jwt");
                const userDocumentId = localStorage.getItem("userDocumentId");

                if (!token || !userDocumentId) {
                    console.error("No authentication token or userDocumentId found");
                    return;
                }

                const res = await fetch(`/api/habits?documentId=${documentId}&userDocumentId=${userDocumentId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        }
                    }
                );

                if (!res.ok) throw new Error("Failed to fetch habit");
                const data = await res.json();

                const formattedHabit = {
                    documentId: data.data.documentId,
                    habit_name: data.data.habitName || "",
                    target: data.data.habitTarget || 0,
                    description: data.data.habitDescription || "",
                    status: data.data.habitCycle || "Daily",
                    progress: data.data.habitProgress || 0,
                };

                setHabit(formattedHabit);
            } catch (error) {
                console.error("Error fetching habit:", error);
            } finally {
                setLoading(false);
            }    
        };
        loadHabit();
    }, [documentId]);

    if (loading) return <p>Loading habit...</p>;
    if (!habit) return <p>Habit not found</p>;


    return (
        <EmptyPageLayout>
            <CreateEditHabit 
                documentId={habit.documentId}
                title="Edit Habit"
                habit_name={habit.habit_name}
                target={habit.target}
                description={habit.description}
                current_cycle={habit.status}
                progress={habit.progress}
            />
        </EmptyPageLayout>
    );
}
