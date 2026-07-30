import React from 'react'
import Navbar from './assets/comp/Navbar'
import About from './assets/comp/About'
import Contact from './assets/comp/Contact'
import Edu from './assets/comp/Edu'
import Hero from './assets/comp/Hero'
import Skill from './assets/comp/Skill'
import Fotter from './assets/comp/Fotter'
import Project from './assets/comp/Project'

const App = () => {
  return (
    <div>
    
      <Navbar />
    <Hero />
      <About />
    <Skill/>
    <Project/>
    <Edu />
      <Contact/>
    <Fotter />

    </div>
  )
}

export default App


