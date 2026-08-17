import React from 'react'
import Header from '../components/Navbar.jsx'
import Projects from '../components/Projects.jsx'
import Navbar from '../components/Navbar.jsx'
import About from '../components/About.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../components/Hero.jsx'
import Contact from '../components/Contact.jsx'

const Portfolio = () => {
  return (
    <div className='bg-slate-950 text-neutral-300 font-jakarta'>
        <Navbar />  
        <Hero />
        <section id="projects"><Projects /></section>
        <section id="about"><About /></section>
        <section id="contact"><Contact /></section>
        <Footer />

    </div>
  )
}

export default Portfolio

