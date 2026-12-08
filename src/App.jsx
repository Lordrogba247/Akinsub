import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

import Navbar from "./1Home/Navbar/Navbar";
import Hero from "./1Home/1Hero/Hero";
import Trusted from "./1Home/2Trusted/Trusted";
import Service from "./1Home/3Service/Service";
import Work from "./1Home/4Work/Work";
import Approach from "./1Home/5Approach/Approach";
import Standard from "./1Home/6Standard/Standard";
import Footer from "./1Home/7Footer/Footer";

import Project from "./2Projects/Project";
import Services from "./3Services/Services";
import About from "./4About/About";
import Downloads from "./5Downloads/Downloads";
import GetInTouch from "./6GetInTouch/GetInTouch";
import TermsOfUse from "./Terms and Privacy/TermsOfUse";
import Privacy from "./Terms and Privacy/Privacy";
import CookieBanner from "./Terms and Privacy/CookieBanner";

import ScrollToTop from "./components/ScrollToTop";

function Home() {
  return (
    <>
      <Hero />
      <Trusted />
      <Service />
      <Work />
      <Approach />
      <Standard />
    </>
  );
}

function App() {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <main>
        <ScrollToTop />
        <section key={location.pathname} className="page-transition">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Project />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/get-in-touch" element={<GetInTouch />} />
            <Route path="/terms-of-use" element={<TermsOfUse />} />
            <Route path="/privacy-policy" element={<Privacy />} />
          </Routes>
        </section>
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}

export default App;