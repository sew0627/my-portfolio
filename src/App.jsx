import React from 'react';
import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Activities from './components/Activities';
import AdditionalSkills from './components/AdditionalSkills';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Activities />
        <AdditionalSkills />
      </main>
      <Footer />
    </>
  );
}

export default App;
