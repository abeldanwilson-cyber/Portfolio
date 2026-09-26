/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Builder from './components/Builder';
import Product from './components/Product';
import Noke from './components/Noke';
import Connect from './components/Connect';

export default function App() {
  return (
    <div className="relative min-h-screen bg-neutral-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Product />
        <Noke />
        <Builder />
        <Connect />
      </main>
    </div>
  );
}
