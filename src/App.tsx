import React from "react";
import Departments from "./components/Departments";
import Ministries from "./components/Ministries";
import Footer from "./components/Footer";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      {/* <VisionMission /> */}
      <Departments />
      <Ministries />
      {/* <Engagement /> */}
      <Footer />
    </div>
  );
}

export default App;
