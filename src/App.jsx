import React from "react";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="App">
      <Navbar />
      <section id="home" className="section">
        <h2>Home Section</h2>
        <p>Welcome to the Home section.</p>
      </section>
      <section id="about" className="section">
        <h2>About Section</h2>
        <p>This is the About section.</p>
      </section>
      <section id="services" className="section">
        <h2>Services Section</h2>
        <p>Here are our services.</p>
      </section>
      <section id="contact" className="section">
        <h2>Contact Section</h2>
        <p>Get in touch with us here.</p>
      </section>
    </div>
  );
}

export default App;
