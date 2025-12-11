import Timer from "../components/Timer";
import EmptyPageLayout from "../components/EmptyPageLayout";
import React from "react";
import { useRouter } from "next/router";

export default function WorkSessionsTimer() {
    const router = useRouter();
    const { name, duration, documentId } = router.query;

    // If no custom duration was sent, fallback to 25 min
    const timeToUse = duration || "25:00";

    return (
        <EmptyPageLayout>
            <Timer 
                time={timeToUse}
                sessionName={name || "Work Session"} 
                documentId={documentId || null}
            />
        </EmptyPageLayout>
    );
}
