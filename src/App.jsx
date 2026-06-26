import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Achievements from './components/Achievements';
import FieldWork from './components/FieldWork';
import Awards from './components/Awards';
import Skills from './components/Skills';
import Contact from './components/Contact';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Achievements />
        <FieldWork />
        <Awards />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
