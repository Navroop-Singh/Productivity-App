import "@/styles/globals.css";
import Home_Navbar from "@/components/Home_Navbar";

export default function App({ Component, pageProps }) {
  return (
    <div>
      <Home_Navbar />
      <Component {...pageProps} />
    </div>
  );
}
