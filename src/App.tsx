import "./App.css";
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="site-root">
      <Hero />
      <main className="container">
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
