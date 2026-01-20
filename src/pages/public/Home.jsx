/**
 * Home Page - Ultra-Modern Landing Page for Advanced School Management System
 * 
 * @component
 * @returns {JSX.Element} The main home page component
 */

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@constants/routes'
import HeroSection from '@components/home/HeroSection'

const Home = () => {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Add page transition effect
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="page-wrapper">
      <div className={`transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        {/* Hero Section */}
        <HeroSection />

        {/* Placeholder for other sections that will be added later */}
        <div className="container-custom section">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gradient mb-4">
              More sections coming soon...
            </h2>
            <p className="text-dark-300 mb-8">
              Features Showcase, Role-Based Previews, Statistics, and CTA sections will be added in subsequent phases.
            </p>
            <Link 
              to={ROUTES.LOGIN} 
              className="btn-primary hover-lift"
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home