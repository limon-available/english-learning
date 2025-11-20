 import { useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Vocabulary from "./components/Vocabulary";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(localStorage.getItem("user"));

  return (
    <div className="w-full">

      {/* Navbar will show only when logged in */}
      {loggedIn && <Navbar setLoggedIn={setLoggedIn} />}

      {/* Banner will show only when NOT logged in */}
      {!loggedIn && <Banner setLoggedIn={setLoggedIn} />}

      {/* Show Vocabulary + FAQ only when logged in */}
      {loggedIn && (
        <>
          <Vocabulary />
          <FAQ />
        </>
      )}

      {/* Footer always visible */}
      <Footer />

    </div>
  );
}
