import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

// little slide indicator dots at the bottom
function SlideIndicators({ active }) {
  return (
    <div className="flex items-center gap-2 justify-center mt-auto pb-6">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="rounded-full transition-all"
          style={{
            width: i === active ? '28px' : '16px',
            height: '4px',
            background: i === active ? '#fff' : 'rgba(255,255,255,0.4)',
          }}
        />
      ))}
    </div>
  )
}

const slides = [
  {
    title: 'Capturing Moments, Creating Memories',
    // gradient bg for desert vibes
    gradient: 'linear-gradient(160deg, #6d28d9 0%, #4c1d95 40%, #2e1065 100%)',
  },
  {
    title: 'Manage Your Finances, Grow Your Wealth',
    gradient: 'linear-gradient(160deg, #0d9488 0%, #065f46 40%, #022c22 100%)',
  },
  {
    title: 'Sell Globally, Earn Locally',
    gradient: 'linear-gradient(160deg, #1e1b4b 0%, #312e81 40%, #1e1b4b 100%)',
  },
]

function Register() {
  const navigate = useNavigate()
  const [firstName, setFirstName] = useState('Fletcher')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [agreed, setAgreed] = useState(true)
  const [currentSlide, setCurrentSlide] = useState(2)

  const handleSubmit = () => {
    if (!firstName || !email || !password) {
      alert('please fill out all fields!')
      return
    }
    navigate('/dashboard')
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 md:p-8"
      style={{ background: '#3d3a56' }}
    >
      <div
        className="w-full max-w-5xl rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl"
        style={{ background: '#252336' }}
      >
        {/* left panel - image/slideshow */}
        <div
          className="hidden md:flex flex-col relative md:w-5/12 min-h-80 md:min-h-auto"
          style={{ background: slides[currentSlide].gradient }}
        >
          {/* top bar */}
          <div className="flex items-center justify-between p-6">
            <div className="flex items-center gap-1">
              <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
                <text x="0" y="20" fontFamily="Syne, sans-serif" fontWeight="700" fontSize="22" fill="white">AMU</text>
              </svg>
            </div>
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-1 text-white text-sm px-4 py-2 rounded-full"
              style={{ background: 'rgba(255,255,255,0.15)' }}
            >
              Back to website <span>→</span>
            </button>
          </div>

          {/* fake desert mountain shape */}
          <div className="flex-1 relative overflow-hidden">
            <div
              className="absolute bottom-0 left-0 right-0"
              style={{
                height: '65%',
                background: 'rgba(30,10,60,0.6)',
                clipPath: 'polygon(0 60%, 30% 20%, 55% 40%, 80% 10%, 100% 35%, 100% 100%, 0 100%)',
              }}
            />
            <div
              className="absolute bottom-0 left-0 right-0"
              style={{
                height: '50%',
                background: 'rgba(15,5,40,0.8)',
                clipPath: 'polygon(0 80%, 20% 50%, 45% 65%, 70% 30%, 90% 55%, 100% 40%, 100% 100%, 0 100%)',
              }}
            />
          </div>

          {/* slide text + indicators */}
          <div className="p-6 pt-0">
            <p className="text-white text-xl font-semibold text-center mb-4" style={{ fontFamily: 'Syne, sans-serif' }}>
              {slides[currentSlide].title}
            </p>
            <div className="flex items-center gap-2 justify-center">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className="rounded-full transition-all"
                  style={{
                    width: i === currentSlide ? '28px' : '16px',
                    height: '4px',
                    background: i === currentSlide ? '#fff' : 'rgba(255,255,255,0.4)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* right panel - form */}
        <div className="flex-1 p-8 md:p-10 flex flex-col justify-center">
          <h1
            className="text-white text-3xl md:text-4xl font-bold mb-2"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Create an account
          </h1>
          <p className="text-gray-400 text-sm mb-8">
            Already have an account?{' '}
            <button
              onClick={() => navigate('/dashboard')}
              className="text-gray-200 underline hover:text-white"
            >
              Log in
            </button>
          </p>

          {/* name row */}
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="flex-1 rounded-xl px-4 py-3 text-white text-sm outline-none border border-transparent focus:border-purple-500 transition-colors"
              style={{ background: '#3a3654' }}
            />
            <input
              type="text"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="flex-1 rounded-xl px-4 py-3 text-white text-sm outline-none border border-transparent focus:border-purple-500 transition-colors"
              style={{ background: '#3a3654' }}
            />
          </div>

          {/* email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl px-4 py-3 text-white text-sm outline-none border border-transparent focus:border-purple-500 transition-colors mb-4"
            style={{ background: '#3a3654' }}
          />

          {/* password */}
          <div className="relative mb-5">
            <input
              type={showPass ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl px-4 py-3 text-white text-sm outline-none border border-transparent focus:border-purple-500 transition-colors pr-12"
              style={{ background: '#3a3654' }}
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showPass ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3l18 18M10.5 10.677A2 2 0 0112 10c1.105 0 2 .895 2 2a2 2 0 01-.323 1.094M6.343 6.343A9.965 9.965 0 002 12c1.657 4 5.373 7 10 7a9.96 9.96 0 006.343-2.343" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              )}
            </button>
          </div>

          {/* terms checkbox */}
          <label className="flex items-center gap-3 mb-6 cursor-pointer">
            <div
              onClick={() => setAgreed(!agreed)}
              className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 cursor-pointer"
              style={{ background: agreed ? '#7c3aed' : '#3a3654', border: agreed ? 'none' : '2px solid #555' }}
            >
              {agreed && (
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <span className="text-gray-400 text-sm">
              I agree to the{' '}
              <span className="text-gray-200 underline cursor-pointer hover:text-white">Terms &amp; Conditions</span>
            </span>
          </label>

          {/* create account btn */}
          <button
            onClick={handleSubmit}
            className="w-full py-4 rounded-xl text-white font-semibold text-sm hover:opacity-90 active:scale-95 transition-all mb-6"
            style={{ background: '#7c3aed' }}
          >
            Create account
          </button>

          {/* divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.1)' }} />
            <span className="text-gray-500 text-xs">Or register with</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.1)' }} />
          </div>

          {/* social buttons */}
          <div className="flex gap-3">
            <button
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white text-sm border transition-all hover:bg-white hover:text-gray-900"
              style={{ border: '1px solid rgba(255,255,255,0.15)' }}
            >
              {/* google icon */}
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
            <button
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white text-sm border transition-all hover:bg-white hover:text-gray-900"
              style={{ border: '1px solid rgba(255,255,255,0.15)' }}
            >
              {/* apple icon */}
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Apple
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
