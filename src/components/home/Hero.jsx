
import Navbar from '../layout/Navbar'
import { Link } from 'react-router-dom'

function Hero() {
    return (
        <section
            id="home"
            className="hero relative flex min-h-[760px] items-center text-white md:min-h-[850px]"
        >
            <Navbar />

            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-36 md:px-12 lg:px-20">
                <div className="max-w-[760px]">

                    <div className="mb-7 flex items-center gap-4">
                        <span className="h-px w-12 bg-[#D5B98A]" />
                        <p className="text-[10px] tracking-[0.35em] text-[#E9DCC2]">
                            DISCOVER THE LAND OF A THOUSAND HILLS
                        </p>
                    </div>

                    <h1 className="serif text-5xl font-normal leading-[1.12] sm:text-6xl md:text-7xl lg:text-[88px]">
                        Find your way
                        <br />
                        into the heart
                        <br />
                        <span className="italic text-[#E9DCC2]">
                            of Rwanda.
                        </span>
                    </h1>

                    <p className="mt-8 max-w-[430px] text-sm leading-7 text-white/80 md:text-base">
                        Discover breathtaking landscapes, extraordinary wildlife,
                        vibrant culture and unforgettable journeys across Rwanda.
                    </p>

                    <div className="mt-10 flex flex-wrap items-center gap-5">
                        <Link
                            to="/destinations"
                            className="bg-[#ceb88d] px-8 py-4 text-[11px] tracking-[0.15em] text-[#161007] transition hover:bg-white"
                        >
                            EXPLORE DESTINATIONS
                        </Link>

                        <a
                            href="#experiences"
                            className="border-b border-white/70 pb-2 text-[11px] tracking-[0.13em] hover:text-[#E9DCC2]"
                        >
                            DISCOVER EXPERIENCES ↗
                        </a>
                    </div>
                </div>

                <div className="mt-24 flex flex-col justify-between gap-6 border-t border-white/30 pt-6 sm:flex-row sm:items-end">
                    <div>
                        <p className="text-[9px] tracking-[0.3em] text-white/60">
                            YOUR NEXT ADVENTURE
                        </p>

                        <p className="serif mt-2 text-xl">
                            Explore. Experience. Remember.
                        </p>
                    </div>

                    <p className="text-[10px] tracking-[0.2em] text-white/70">
                        RWANDA · EAST AFRICA
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Hero
