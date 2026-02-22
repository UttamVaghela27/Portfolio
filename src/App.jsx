import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import './App.css';

// Lazy load components for optimization
const Hero = lazy(() => import('./components/Hero'));
const About = lazy(() => import('./components/About'));
const Projects = lazy(() => import('./components/Projects'));
const Skills = lazy(() => import('./components/Skills'));
const Resume = lazy(() => import('./components/Resume'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

// Loading component
const SectionLoader = () => (
  <div className="section-loader">
    <div className="loader-dots">
      <span></span>
      <span></span>
      <span></span>
    </div>
  </div>
);

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Suspense fallback={<SectionLoader />}>
          <Hero />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <About />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Projects />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Skills />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Resume />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      <div className="bg-glow top-right"></div>
      <div className="bg-glow bottom-left"></div>
    </div>
  );
}

export default App;
