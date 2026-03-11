import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Leadership from './components/Leadership'
import Research from './components/Research'
import Skills from './components/Skills'
import Contact from './components/Contact'
import './App.css'

function App() {
  return (
    <div className="app" id="top">
      <Nav />
      <Hero />
      <main>
        <About />
        <Education />
        <Leadership />
        <Research />
        <Skills />
        <Contact />
      </main>
    </div>
  )
}

export default App
