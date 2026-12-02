import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <footer className="bg-[#161007] px-6 py-16 text-[#F5F0E5] md:px-12 lg:px-20">
            <div className="mx-auto max-w-7xl">
                <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-3">
                    <div>
                        <Link to="/" className="inline-block">
                            <span className="serif block text-3xl tracking-[0.2em]">
                                BEYOND
                            </span>
                            <span className="mt-1 block text-[9px] tracking-[0.38em]">
                                DISCOVER RWANDA
                            </span>
                        </Link>

                        <p className="mt-6 max-w-xs text-sm leading-7 text-[#BCB29E]">
                            Discover Rwanda through remarkable destinations,
                            meaningful experiences and unforgettable journeys.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em]">
                            Explore
                        </h3>

                        <ul className="space-y-4 text-sm text-[#BCB29E]">
                            <li><Link to="/" className="hover:text-white">Home</Link></li>
                            <li><Link to="/destinations" className="hover:text-white">Destinations</Link></li>
                            <li><Link to="/experiences" className="hover:text-white">Experiences</Link></li>
                            <li><Link to="/itinerary" className="hover:text-white">Plan your trip</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em]">
                            Discover more
                        </h3>

                        <ul className="space-y-4 text-sm text-[#BCB29E]">
                            <li><a href="#contact" className="hover:text-white">Contact</a></li>
                            <li><a href="#contact" className="hover:text-white">About BEYOND</a></li>
                            <li><a href="#contact" className="hover:text-white">Travel inspiration</a></li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-[#BCB29E] md:flex-row">
                    <p>© {new Date().getFullYear()} BEYOND. All rights reserved.</p>
                    <p>Made with love for Rwanda.</p>
                </div>
            </div>
        </footer>
    )
}