import './App.css'
import { About } from './components/About/About'
import { Hero } from './components/Hero/Hero'
import { Navbar } from './components/Navbar/Navbar'
import { Service } from './components/Service/Service'
import { Demo } from './components/Demo/Demo';
import { Contact } from "./components/Contact/Contact";
import { Footer } from "./components/Footer/Footer";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";

function App() {

  return (
    <Router basename="/Landing-Page/">
      <Routes>
        <Route path="/" element={
          <>
            <Navbar />
            <main>
              <Hero />
              <Demo />
              <Service />
              <About />
              <Contact/>
            </main>
            <Footer/>
          </>
        } />
      </Routes>
    </Router>
  )
}

export default App
