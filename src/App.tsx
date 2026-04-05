import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import SeedData from "./components/SeedData";

function HomePage() {
  return (
    <main className="pixel-grid">
      <Hero />
      <AboutMe />
      <Experience />
    </main>
  );
}

function StatsPage() {
  return (
    <main className="pixel-grid">
      <Skills />
      <Projects />
    </main>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-game-bg">
        <Header />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/admin" element={<SeedData />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
