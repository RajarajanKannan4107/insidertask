import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// mini bar chart component
function MiniBarChart({ color, activeIdx }) {
  const heights = [30, 50, 40, 60, 45, 55, activeIdx !== undefined ? 80 : 65]
  return (
    <div className="flex items-end gap-1 h-12">
      {heights.map((h, i) => (
        <div
          key={i}
          className="w-3 rounded-sm transition-all"
          style={{
            height: `${h}%`,
            background: i === heights.length - 1 ? color : '#e5e7eb',
            opacity: i === heights.length - 1 ? 1 : 0.6,
          }}
        />
      ))}
    </div>
  )
}

const navItems = [
  { label: 'Dashboard', icon: '▦' },
  { label: 'Transactions', icon: '⇄' },
  { label: 'Contacts', icon: '◉' },
  { label: 'Features', icon: '✦' },
  { label: 'Library', icon: '▐▌' },
]

const settingsItems = [
  { label: 'Base Wallet', icon: '◈' },
  { label: 'My Contacts', icon: '⊕' },
  { label: 'Invoices', icon: '≡' },
  { label: 'Schedules', icon: '⚙' },
]

const transactions = [
  { name: 'Payment Sent to Shakir', amount: '$560.00', negative: true },
  { name: 'Salary from Redwhale', amount: '$12,200.00', negative: false },
  { name: 'Money Sent to Wise.com', amount: '$3,000.00', negative: true },
]

const transactions2 = [
  { name: 'Purchased Macbook Pro', amount: '$5560.00', negative: true },
]

const upcoming = [
  { label: 'Water Bill', sub: 'Unsuccessfully', amount: '-$280', color: '#3b82f6', icon: '💧', day: 'Today' },
  { label: 'Income: Salary Oct', sub: 'Successfully', amount: '+$1200', color: '#ef4444', icon: '📅', day: 'Tomorrow' },
  { label: 'Electric Bill', sub: 'Successfully', amount: '-$480', color: '#3b82f6', icon: '⚡', day: null },
  { label: 'Income : Jane transfers', sub: 'Successfully', amount: '+ $500', color: '#f59e0b', icon: '📋', day: null },
  { label: 'Income : Jane transfers', sub: 'Successfully', amount: '+ $500', color: '#f59e0b', icon: '📋', day: null },
]

function Dashboard() {
  const navigate = useNavigate()
  const [activeNav, setActiveNav] = useState('Dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen flex" style={{ background: '#f1f5f9' }}>
      {/* sidebar */}
      <aside
        className={`
          fixed md:static z-40 inset-y-0 left-0
          flex flex-col bg-white shadow-md
          transition-transform duration-300
          w-56
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* logo */}
        <div className="flex items-center gap-2 px-5 py-6 border-b border-gray-100">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#6d28d9' }}>
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="font-bold text-gray-900 text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>Super Finti</span>
        </div>

        {/* main nav */}
        <div className="px-4 pt-5 pb-2">
          <p className="text-gray-400 text-xs font-medium mb-3">Main Navigation</p>
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveNav(item.label)}
              className={`
                w-full flex items-center justify-between px-3 py-2.5 rounded-xl mb-1 text-sm transition-all
                ${activeNav === item.label
                  ? 'bg-purple-50 text-purple-700 font-semibold'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                }
              `}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </div>
              <span className="text-gray-300 text-xs">›</span>
            </button>
          ))}
        </div>

        {/* settings nav */}
        <div className="px-4 pt-2 pb-2">
          <p className="text-gray-400 text-xs font-medium mb-3">Settings &amp; Schedules</p>
          {settingsItems.map((item) => (
            <button
              key={item.label}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl mb-1 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-all"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </div>
              <span className="text-gray-300 text-xs">›</span>
            </button>
          ))}
        </div>

        {/* help card */}
        <div className="mt-auto mx-4 mb-6 rounded-2xl p-4 text-center" style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mx-auto mb-2">
            <span className="text-orange-500 font-bold text-sm">?</span>
          </div>
          <p className="text-white font-semibold text-xs mb-1">Help Center</p>
          <p className="text-orange-100 text-xs mb-3">Having trouble in Finti. Please contact us for more questions.</p>
          <button className="w-full bg-white text-orange-500 rounded-xl py-2 text-xs font-semibold hover:bg-orange-50 transition-all">
            Go To Help Center
          </button>
        </div>
      </aside>

      {/* overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* top bar */}
        <header
          className="flex items-center justify-between px-4 md:px-8 py-4"
          style={{ background: 'linear-gradient(135deg, #6d28d9 0%, #7c3aed 50%, #8b5cf6 100%)' }}
        >
          <div className="flex items-center gap-3">
            {/* mobile hamburger */}
            <button
              className="md:hidden text-white mr-1"
              onClick={() => setSidebarOpen(true)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex items-center gap-2 bg-white bg-opacity-20 rounded-xl px-3 py-2">
              <svg className="w-4 h-4 text-white opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-white text-sm placeholder-purple-200 outline-none w-28 md:w-48"
              />
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button className="hidden md:block text-white opacity-70 hover:opacity-100">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <button className="hidden md:block text-white opacity-70 hover:opacity-100">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </button>
            <button className="text-white opacity-70 hover:opacity-100">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="5" cy="12" r="1.5" />
                <circle cx="12" cy="12" r="1.5" />
                <circle cx="19" cy="12" r="1.5" />
              </svg>
            </button>
            <div className="hidden md:flex items-center gap-4 border-l border-purple-400 pl-4">
              <button className="text-white text-sm font-medium">Wallet</button>
              <button className="text-purple-200 text-sm">Invoices</button>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden md:block text-white text-sm">Hi, Shakir</span>
              <div className="w-8 h-8 rounded-full bg-orange-400 flex items-center justify-center text-white text-sm font-bold">S</div>
            </div>
          </div>
        </header>

        {/* cards row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-4 md:px-8 py-6 -mt-0">
          {/* debit card */}
          <div className="rounded-3xl p-5 col-span-1" style={{ background: '#d1fae5' }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-white" />
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-gray-400" />
              </div>
            </div>
            <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">Card Number</p>
            <p className="text-gray-900 font-bold text-base md:text-lg mb-4">3829 4820 4629 5025</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-widest">Card Holder Name</p>
                <p className="text-gray-900 font-semibold text-sm">Anita Rose</p>
              </div>
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-widest">Valid Thru</p>
                <p className="text-gray-900 font-semibold text-sm">09/17</p>
              </div>
            </div>
          </div>

          {/* savings status */}
          <div className="rounded-3xl p-5 col-span-1 flex flex-col justify-between" style={{ background: '#ff8c69' }}>
            <div className="flex items-center justify-between">
              <p className="text-white font-semibold text-base">Your Saving Status</p>
              <button className="w-6 h-6 rounded-full border border-white flex items-center justify-center text-white text-xs">?</button>
            </div>
            <div className="flex items-center gap-4 mt-4">
              <div className="w-12 h-12 rounded-xl bg-white bg-opacity-20 flex items-center justify-center">
                <span className="text-xl">📦</span>
              </div>
              <div>
                <p className="text-white text-2xl font-bold">4.28%</p>
                <p className="text-orange-100 text-sm">Your spending increased</p>
              </div>
            </div>
          </div>

          {/* working balance */}
          <div className="rounded-3xl p-5 col-span-1" style={{ background: '#00d4c8' }}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-teal-900 font-semibold text-sm">Your Working Balance</p>
              <button className="text-teal-700 text-xs underline">Saving Account</button>
            </div>
            <p className="text-teal-900 text-2xl md:text-3xl font-bold mt-4">PKR 9,250,000</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-teal-700 text-sm">PKR</span>
              <span className="text-teal-700 text-sm">▾</span>
            </div>
          </div>
        </div>

        {/* stats row */}
        <div className="grid grid-cols-3 gap-4 px-4 md:px-8 mb-6">
          {[
            { label: 'Spending By Week', main: '210k', sub: '23k ↑', color: '#f97316', note: 'Current Month' },
            { label: 'Savings', main: '185k', sub: '45k ↑', color: '#6d28d9', note: 'Current Month' },
            { label: 'Credit Card Spendings', main: '124k', sub: '29% ↑', color: '#14b8a6', note: 'Current Month' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-xs mb-1">{stat.label}</p>
                <div className="flex items-center gap-2">
                  <p className="font-bold text-base" style={{ color: stat.color }}>{stat.main}</p>
                  <span className="text-green-500 text-xs bg-green-50 px-1.5 py-0.5 rounded-full">{stat.sub}</span>
                </div>
                <p className="text-gray-400 text-xs mt-1">{stat.note}</p>
              </div>
              <MiniBarChart color={stat.color} activeIdx={i} />
            </div>
          ))}
        </div>

        {/* bottom section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4 md:px-8 pb-8">
          {/* latest transactions */}
          <div className="bg-white rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="font-semibold text-gray-900">Latest Transactions</p>
              <div className="flex gap-2">
                <button className="text-gray-400 hover:text-gray-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
                <button className="text-gray-400 hover:text-gray-600">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </button>
              </div>
            </div>

            <p className="text-gray-400 text-xs mb-3">Mon, Mar 1</p>
            {transactions.map((t, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs">
                    {t.negative ? '⇄' : '⇄'}
                  </div>
                  <span className="text-gray-700 text-sm">{t.name}</span>
                </div>
                <span className={`text-sm font-medium ${t.negative ? 'text-orange-500' : 'text-gray-900'}`}>
                  {t.amount}
                </span>
              </div>
            ))}

            <p className="text-gray-400 text-xs mt-4 mb-3">Mon, Mar 1</p>
            {transactions2.map((t, i) => (
              <div key={i} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs">⇄</div>
                  <span className="text-gray-700 text-sm">{t.name}</span>
                </div>
                <span className="text-orange-500 text-sm font-medium">{t.amount}</span>
              </div>
            ))}
          </div>

          {/* upcoming transactions */}
          <div className="bg-white rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="font-semibold text-gray-900">Upcoming Transactions</p>
              <button className="text-purple-600 text-xs font-medium hover:underline">View All</button>
            </div>

            {upcoming.map((u, i) => {
              const showDay = u.day && (i === 0 || upcoming[i - 1].day !== u.day)
              return (
                <div key={i}>
                  {showDay && (
                    <p className="text-gray-400 text-xs mb-2 mt-2 first:mt-0">{u.day}</p>
                  )}
                  <div className="flex items-center justify-between py-2.5">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center text-base"
                        style={{ background: `${u.color}20` }}
                      >
                        {u.icon}
                      </div>
                      <div>
                        <p className="text-gray-800 text-sm font-medium">{u.label}</p>
                        <p className="text-gray-400 text-xs">{u.sub}</p>
                      </div>
                    </div>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: u.amount.startsWith('+') ? '#10b981' : '#ef4444' }}
                    >
                      {u.amount}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
