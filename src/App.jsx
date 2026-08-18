import React from 'react';
import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import BASkills from './components/BASkills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <>
      <Background />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Skills />
        <BASkills />
        <Projects />
        <Education />
        <Certifications />
      </main>
      <Footer />
    </>
  );
}

export default App;
