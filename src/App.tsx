/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import CertificationsEducation from './components/CertificationsEducation';
import TechStack from './components/TechStack';
import Connect from './components/Connect';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-neutral-950 text-neutral-50">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <CertificationsEducation />
          <TechStack />
        </main>
        <Connect />
      </div>
    </MotionConfig>
  );
}
