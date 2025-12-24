import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import Articles from './components/Articles';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Gallery />
        <Articles />
        <Contact />
      </main>
    </div>
  );
}

export default App;
