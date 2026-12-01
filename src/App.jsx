import Hero from "./hero.jsx";
import Nav from "./nav.jsx";
import About from "./about.jsx"
import Skills from "./skills.jsx"
import Builds from "./builds.jsx"
import ContactForm from "./contactForm.jsx"
import Footer from "./footer.jsx"

export default function App() {
  return (
    <div className="App">
      <Hero />
      <Nav />
      <main>
        <About />
        <Skills />
        <Builds />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}