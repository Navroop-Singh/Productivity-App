import Timer from "../components/Timer";
import EmptyPageLayout from "../components/EmptyPageLayout";
import React from "react";

export default function WorkSessionsTimer() {
    return (
        <EmptyPageLayout>
            <Timer time="25:00" />
        </EmptyPageLayout>
    );
}