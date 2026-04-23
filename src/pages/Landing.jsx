import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// lil svg blob thing for the hero
function BlobCharacter() {
  return (
    <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
      {/* back cards */}
      <div
        className="absolute w-52 h-52 md:w-64 md:h-64 rounded-3xl"
        style={{ background: '#14b8a6', transform: 'rotate(-15deg) translate(20px, 10px)' }}
      />
      <div
        className="absolute w-52 h-52 md:w-64 md:h-64 rounded-3xl"
        style={{ background: '#f97316', transform: 'rotate(-30deg) translate(-10px, 20px)' }}
      />
      {/* front card with face */}
      <div
        className="relative w-52 h-52 md:w-64 md:h-64 rounded-3xl flex items-center justify-center"
        style={{ background: '#facc15' }}
      >
        <div className="flex gap-6">
          <div className="w-4 h-6 bg-gray-900 rounded-full"></div>
          <div className="w-4 h-6 bg-gray-900 rounded-full"></div>
        </div>
      </div>
      {/* wavy line thing */}
      <svg
        className="absolute bottom-0 left-[-80px]"
        width="120"
        height="60"
        viewBox="0 0 120 60"
        style={{ overflow: 'visible' }}
      >
        <path
          d="M0 30 Q30 10 60 30 Q90 50 120 30"
          stroke="#14b8a6"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    </div>
  )
}

function Landing() {
  const navigate = useNavigate()
  const [mobileMenu, setMobileMenu] = useState(false)

  return (
    <div className="min-h-screen" style={{ background: '#1e1b4b' }}>
      {/* navbar */}
      <nav className="flex items-center justify-between px-8 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg"
            style={{ background: '#fff' }}
          >
            <svg viewBox="0 0 32 32" className="w-8 h-8 p-1">
              <rect x="4" y="4" width="10" height="10" rx="2" fill="#1e1b4b" />
              <rect x="18" y="4" width="10" height="10" rx="2" fill="#1e1b4b" />
              <rect x="4" y="18" width="10" height="10" rx="2" fill="#1e1b4b" />
            </svg>
          </div>
          <span className="text-white font-bold text-xl" style={{ fontFamily: 'Syne, sans-serif' }}>
            Picksell
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Catalogue</a>
          <a href="#" className="text-white text-sm font-medium border-b-2 border-teal-400 pb-1">Business</a>
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Shopping</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => navigate('/register')}
            className="px-5 py-2 text-white border border-white rounded-lg text-sm hover:bg-white hover:text-indigo-900 transition-all"
          >
            Sign in
          </button>
          <button
            onClick={() => navigate('/register')}
            className="px-5 py-2 text-indigo-900 bg-white rounded-lg text-sm font-medium hover:bg-yellow-300 transition-all"
          >
            Get Started
          </button>
          <span className="text-gray-400 text-sm ml-2">English ▾</span>
        </div>

        {/* mobile hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* mobile menu */}
      {mobileMenu && (
        <div className="md:hidden bg-indigo-900 px-8 py-4 flex flex-col gap-4">
          <a href="#" className="text-gray-300 text-sm">Catalogue</a>
          <a href="#" className="text-white text-sm font-medium">Business</a>
          <a href="#" className="text-gray-300 text-sm">Shopping</a>
          <button
            onClick={() => navigate('/register')}
            className="px-5 py-2 text-white border border-white rounded-lg text-sm text-left"
          >
            Sign in
          </button>
          <button
            onClick={() => navigate('/register')}
            className="px-5 py-2 text-indigo-900 bg-white rounded-lg text-sm font-medium text-left"
          >
            Get Started
          </button>
        </div>
      )}

      {/* hero */}
      <div className="max-w-7xl mx-auto px-8 pt-16 pb-20 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 max-w-xl">
          <h1
            className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            The hassle-free platform to sell globally for less
          </h1>
          <p className="text-gray-300 text-lg mb-10">
            Connect your bank account and start selling to the world today!
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => navigate('/register')}
              className="px-8 py-4 rounded-xl font-semibold text-gray-900 transition-all hover:scale-105"
              style={{ background: '#facc15' }}
            >
              Get Started
            </button>
            <button className="px-8 py-4 rounded-xl font-semibold text-white border border-white hover:bg-white hover:text-indigo-900 transition-all">
              Book a demo
            </button>
          </div>
        </div>

        <div className="flex-shrink-0">
          <BlobCharacter />
        </div>
      </div>

      {/* features row */}
      <div className="max-w-7xl mx-auto px-8 pb-20">
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '48px' }}
        >
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-indigo-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="3" width="8" height="6" rx="1" strokeWidth="1.5" />
                <rect x="14" y="3" width="8" height="6" rx="1" strokeWidth="1.5" />
                <rect x="2" y="15" width="8" height="6" rx="1" strokeWidth="1.5" />
                <rect x="14" y="15" width="8" height="6" rx="1" strokeWidth="1.5" />
              </svg>
            </div>
            <div>
              <p className="text-white font-semibold text-base">Instant Web &amp; App</p>
              <p className="text-gray-400 text-sm mt-1">Start selling today</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-indigo-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 14l-4-4 4-4m6 8l4-4-4-4" />
              </svg>
            </div>
            <div>
              <p className="text-white font-semibold text-base">Integrated payments</p>
              <p className="text-gray-400 text-sm mt-1">&lt;1% transaction fees</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center flex-shrink-0">
              <svg className="w-7 h-7 text-indigo-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
            </div>
            <div>
              <p className="text-white font-semibold text-base">Integrated global delivery and logistics</p>
              <p className="text-gray-400 text-sm mt-1">Live tracking</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landing
