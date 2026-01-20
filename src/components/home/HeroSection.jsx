/**
 * Hero Section - Ultra-Modern Hero Component for Home Page
 * 
 * Features:
 * - Animated gradient headline with typewriter effect
 * - Subheading with glow effect
 * - 3D floating dashboard preview mockup
 * - CTA buttons with glow effects
 * - Animated background particles/gradients
 * - Fully responsive design
 * 
 * @component
 * @returns {JSX.Element} The hero section component
 */

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@constants/routes'
import { Monitor, Users, BarChart3, Clock, Lock, Zap, Globe, PlayCircle } from 'lucide-react'

const HeroSection = () => {
  const [typingComplete, setTypingComplete] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)
  const dashboardRef = useRef(null)

  useEffect(() => {
    // Typewriter animation timing
    const typingTimer = setTimeout(() => {
      setTypingComplete(true)
    }, 3500) // Match typewriter animation duration

    // Dashboard preview animation timing
    const dashboardTimer = setTimeout(() => {
      setShowDashboard(true)
    }, 1000)

    return () => {
      clearTimeout(typingTimer)
      clearTimeout(dashboardTimer)
    }
  }, [])

  // Animated background gradient
  const animatedGradient = {
    background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 50%, var(--color-accent) 100%)',
    backgroundSize: '200% 200%',
    animation: 'gradient-shift 8s ease infinite',
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={animatedGradient}
      ></div>

      {/* Particle-like floating elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div 
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary-500 opacity-30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float-slow ${4 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Main Headline with Typewriter Effect */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-gradient block mb-2">Revolutionize</span>
              <span className="text-gradient block mb-2">School Management</span>
              <span className={`typewriter inline-block ${typingComplete ? 'border-transparent' : ''}`}>
                with AI-Powered Insights
              </span>
            </h1>

            {/* Subheading with Glow Effect */}
            <p className="text-xl md:text-2xl text-dark-300 mb-8 glow-animate-blue">
              The ultimate solution for modern educational institutions
            </p>

            {/* Feature Icons Row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              <div className="flex items-center gap-2 text-primary-400">
                <Users className="w-5 h-5" />
                <span className="text-sm">All Roles</span>
              </div>
              <div className="flex items-center gap-2 text-secondary-400">
                <BarChart3 className="w-5 h-5" />
                <span className="text-sm">Real-time Analytics</span>
              </div>
              <div className="flex items-center gap-2 text-accent-400">
                <Zap className="w-5 h-5" />
                <span className="text-sm">AI Powered</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link 
                to={ROUTES.LOGIN}
                className="btn-primary glow-animate-blue hover-lift"
              >
                Get Started
                <span className="ml-2">→</span>
              </Link>
              <button 
                className="btn-glass glow-animate-purple hover-lift flex items-center gap-2"
                onClick={() => {
                  // Demo button functionality - could open modal in future
                  console.log('Watch demo clicked')
                }}
              >
                <PlayCircle className="w-5 h-5" />
                Watch Demo
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-6">
              <div className="flex items-center gap-2 text-dark-400">
                <Clock className="w-4 h-4 text-primary-500" />
                <span className="text-sm">24/7 Support</span>
              </div>
              <div className="flex items-center gap-2 text-dark-400">
                <Lock className="w-4 h-4 text-secondary-500" />
                <span className="text-sm">Enterprise Security</span>
              </div>
              <div className="flex items-center gap-2 text-dark-400">
                <Globe className="w-4 h-4 text-accent-500" />
                <span className="text-sm">Global Compliance</span>
              </div>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="relative flex justify-center items-center">
            <div 
              ref={dashboardRef}
              className={`transition-all duration-1000 ${showDashboard ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              {/* 3D Floating Dashboard Mockup */}
              <div className="relative w-full max-w-md">
                {/* Dashboard Card */}
                <div className="glass-card-strong rounded-3xl p-6 border-2 border-primary-500/20 float-animation">
                  <div className="bg-dark-800 rounded-2xl p-4 mb-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gradient">Dashboard Preview</h3>
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                    </div>

                    {/* Mock Chart */}
                    <div className="h-32 bg-dark-900 rounded-lg flex items-end justify-around p-4 mb-4">
                      {[20, 45, 30, 60, 25, 50, 35].map((height, i) => (
                        <div 
                          key={i}
                          className="w-6 bg-primary-500 rounded-t" 
                          style={{ height: `${height}%` }}
                        ></div>
                      ))}
                    </div>

                    {/* Mock Stats */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gradient">1,248</div>
                        <div className="text-xs text-dark-400">Students</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gradient">48</div>
                        <div className="text-xs text-dark-400">Teachers</div>
                      </div>
                    </div>

                    {/* Mock Navigation */}
                    <div className="mt-4 flex justify-around text-xs text-dark-400">
                      <div className="flex flex-col items-center">
                        <Monitor className="w-4 h-4 mb-1" />
                        <span>Dashboard</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Users className="w-4 h-4 mb-1" />
                        <span>Students</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <BarChart3 className="w-4 h-4 mb-1" />
                        <span>Reports</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating decorative elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-500 rounded-full opacity-50 animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-secondary-500 rounded-full opacity-50 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="absolute top-1/2 -right-8 w-4 h-4 bg-accent-500 rounded-full opacity-50 animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom decorative wave */}
      <div className="absolute bottom-0 left-0 right-0 h-20 overflow-hidden">
        <svg 
          viewBox="0 0 1200 120"
          className="w-full h-full fill-current text-dark-950"
          preserveAspectRatio="none"
        >
          <path 
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
          ></path>
          <path 
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
          ></path>
          <path 
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
          ></path>
        </svg>
      </div>
    </section>
  )
}

export default HeroSection