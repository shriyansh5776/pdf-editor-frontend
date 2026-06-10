import React from 'react'
import Navbar from '../components/Navbar.jsx'
import { Link } from 'react-router-dom'
import AboutSection from '../components/AboutSection.jsx'
import Details from '../components/Details.jsx'
import Footer from '../components/Footer.jsx'



const Dashboard = () => {
  return (
    <div>
      <Navbar/>
      <AboutSection/>
      <Details/>
      <Footer/>
    </div>
  )
}

export default Dashboard