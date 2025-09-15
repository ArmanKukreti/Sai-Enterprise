import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services"
import Gallery from "./pages/Gallery"
import Clients from "./pages/Clients"
import Contact from "./pages/Contact"
import Footer from "./components/Footer"

function App() {

  return (
    <>
      <Navbar/>
      <Routes>
        <Route element={<Home/>} path="/"/>
        <Route element={<About/>} path="/about"/>
        <Route element={<Services/>} path="/services"/>
        <Route element={<Gallery/>} path="/gallery"/>
        <Route element={<Clients/>} path="/clients"/>
        <Route element={<Contact/>} path="/contact"/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
