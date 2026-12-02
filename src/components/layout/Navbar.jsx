
import { useState } from 'react'

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'About', href: '#about' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="absolute left-0 top-0 z-30 w-full text-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-7 md:px-12 lg:px-20">

        <a href="#home" className="leading-tight">
          <span className="serif block text-3xl tracking-[0.2em]">
            BEYOND
          </span>
          <span className="block text-[9px] tracking-[0.38em]">
            DISCOVER RWANDA
          </span>
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link text-xs tracking-wider text-white/90"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#plan"
          className="hidden border border-white/70 px-6 py-3 text-[11px] tracking-widest transition hover:bg-[#F5F0E5] hover:text-[#161007] md:block"
        >
          PLAN YOUR TRIP
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <nav className="mx-5 flex flex-col gap-5 bg-[#F5F0E5] p-7 text-[#161007] shadow-xl md:hidden">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-wider"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#plan"
            onClick={() => setMenuOpen(false)}
            className="bg-[#5A4527] px-5 py-3 text-center text-xs tracking-widest text-white"
          >
            PLAN YOUR TRIP
          </a>
        </nav>
      )}
    </header>
  )
}

export default Navbar
