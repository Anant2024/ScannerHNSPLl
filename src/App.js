import React from "react";
import Header from "./components/Header";
import LandingForm from "./components/LandingForm";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main>
        {/* <p className="breadcrumb"> Grow With Us</p> */}
        <h2>Grow With Holstein</h2>
        <p className="subtitle">
          Join us on the journey to growth. Fill out the form below and our
          team will reach out to you.
        </p>
        <LandingForm />
      </main>
    </>
  );
}

export default App;
