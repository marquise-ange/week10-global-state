
import { useState } from 'react'
import { Link } from 'react-router-dom'

const navigationLinks = [
    { label: 'Home', href: '/' },
    { label: 'Destinations', href: '/destinations' },
    { label: 'Experiences', href: '/experiences' },
    { label: 'About', href: '/about' },
]

function Navbar({ variant = 'light' }) {
    const [menuOpen, setMenuOpen] = useState(false)

    const isLightPage = variant === 'dark'

    const textColor = isLightPage ? 'text-[#161007]' : 'text-white'
    const borderColor = isLightPage
        ? 'border-[#5A4527]'
        : 'border-white/70'

    const mobileBackground = isLightPage
        ? 'bg-[#F5F0E5]'
        : 'bg-[#161007]'

    return (
        <header className={`absolute left-0 top-0 z-50 w-full ${textColor}`}>
            <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-7 md:px-12 lg:px-20">

                {/* Brand */}
                <Link
                    to="/"
                    className={`leading-tight ${textColor}`}
                    onClick={() => setMenuOpen(false)}
                >
                    <span className="serif block text-3xl tracking-[0.2em]">
                        BEYOND
                    </span>

                    <span className="mt-1 block text-[9px] tracking-[0.38em]">
                        DISCOVER RWANDA
                    </span>
                </Link>

                {/* Desktop navigation */}
                <nav className="hidden items-center gap-10 md:flex">
                    {navigationLinks.map((link) => (
                        <Link
                            key={link.label}
                            to={link.href}
                            className={`nav-link text-xs tracking-wider transition-opacity hover:opacity-60 ${textColor}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Desktop button */}
                <Link
                    to="/itinerary"
                    className={`hidden border px-6 py-3 text-[11px] tracking-widest transition duration-300 md:block ${borderColor} ${textColor} ${isLightPage
                        ? 'hover:bg-[#5A4527] hover:text-white'
                        : 'hover:bg-[#F5F0E5] hover:text-[#161007]'
                        }`}
                >
                    PLAN YOUR TRIP
                </Link>

                {/* Mobile menu button */}
                <button
                    type="button"
                    onClick={() => setMenuOpen((previous) => !previous)}
                    className={`text-3xl transition-opacity hover:opacity-60 md:hidden ${textColor}`}
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? '×' : '☰'}
                </button>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <nav
                    className={`mx-5 flex flex-col gap-6 border p-7 shadow-xl md:hidden ${isLightPage
                        ? 'border-[#BCB29E] bg-[#F5F0E5] text-[#161007]'
                        : 'border-white/10 bg-[#161007] text-white'
                        }`}
                >
                    {navigationLinks.map((link) => (
                        <Link
                            key={link.label}
                            to={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="text-sm tracking-wider transition-opacity hover:opacity-60"
                        >
                            {link.label}
                        </Link>
                    ))}

                    <Link
                        to="/itinerary"
                        onClick={() => setMenuOpen(false)}
                        className={`border px-5 py-3 text-center text-xs tracking-widest transition ${isLightPage
                            ? 'border-[#5A4527] text-[#161007] hover:bg-[#5A4527] hover:text-white'
                            : 'border-white/70 text-white hover:bg-white hover:text-[#161007]'
                            }`}
                    >
                        PLAN YOUR TRIP
                    </Link>
                </nav>
            )}
        </header>
    )
}

export default Navbar
