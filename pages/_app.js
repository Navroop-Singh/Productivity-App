import "@/styles/globals.css";
import "../lib/fontawesome.js";
import Task_Manager_Sort_popup from "@/components/Task_Manager_Sort_popup.jsx";
import Status_Popup from "@/components/Status_Popup.jsx";
import Delete_Popup from "@/components/Delete_Popup.jsx";




export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      {/* <Task_Manager_Sort_popup /> */}
      <Status_Popup />
      <Delete_Popup />
    </>
  );
}
