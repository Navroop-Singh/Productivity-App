import "@/styles/globals.css";
import "../lib/fontawesome.js";
import ListEntry from "@/components/ListEntry.jsx";
import HabitEntry from "@/components/HabitEntry.jsx";


export default function App({ Component, pageProps }) {
  return (
    <div>
      <ListEntry />
      <ListEntry 
        task_name="Finish Project"
        due_date="2024-10-11"
        description="Complete the final report and presentation."
        notes="Remember to include all team members' contributions."
      />
      <HabitEntry />
      <HabitEntry 
        habit_name="Daily Exercise"
        target={30}
        progress={15}
        description="Aim to exercise for at least 30 minutes each day."
      />
    </div>
  );
}
