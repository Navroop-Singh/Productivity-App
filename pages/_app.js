import "@/styles/globals.css";
import "../lib/fontawesome.js";
import ListEntry from "@/components/ListEntry.jsx";
import HabitEntry from "@/components/HabitEntry.jsx";




export default function App({ Component, pageProps }) {
  return (
    <div>
        <ListEntry />
        <HabitEntry />
    </div>

  );
}
