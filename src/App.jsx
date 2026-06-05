import React from 'react';
import './App.css';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      {/* Background Animation Elements */}
      <div className="bg-animation">
        <div className="glow-orb one"></div>
        <div className="glow-orb two"></div>
      </div>

      <main className="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
      </main>

      <Footer />
    </div>
  );
}

export default App;
