import React from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import FreeProducts from "../components/Freebook";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Banner />
      <FreeProducts />
      <Footer />
    </>
  );
}

export default Home;
