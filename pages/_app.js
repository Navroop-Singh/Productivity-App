import "@/styles/globals.css";
import MainNavbar from "@/components/MainNavbar";
import EmptyPageLayout from "@/components/EmptyPageLayout";


export default function App({ Component, pageProps }) {
  return (
    <div>
      <EmptyPageLayout>
        <div className="app-container">
          Hello world
        </div>
      </EmptyPageLayout>
    </div>
  );
}
