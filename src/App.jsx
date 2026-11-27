import React from 'react';
import './styles/variables.css';
import './styles/index.css';
import './styles/components.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import About from './components/About';
import Experience from './components/Experience';
import BeyondTheCode from './components/BeyondTheCode';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="portfolio-app">
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <About />
        <Experience />
        <BeyondTheCode />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
