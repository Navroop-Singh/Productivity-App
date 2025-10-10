import "@/styles/globals.css";
import MainNavbar from "@/components/MainNavbar";

import Footer from "./components/footer";

export default function App({ Component, pageProps }) {
  return (
    <div>
      <MainNavbar />
      <p>Hey there, my name is Ebenezer</p>
      <p>Hey there, my name is Gurinder</p>
      <p>Hey there, my name is Navroop</p>
      <Footer></Footer>
    </div>
  );
}
