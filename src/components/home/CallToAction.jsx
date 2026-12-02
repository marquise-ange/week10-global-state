
import { Link } from 'react-router-dom'

export default function CallToAction() {
    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-[#5A4527] px-6 py-28 text-center text-[#F5F0E5] md:px-12"
        >
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full border border-white/10" />

            <div className="relative z-10 mx-auto max-w-3xl">
                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#E9DCC2]">
                    Your story starts here
                </p>

                <h2 className="serif text-4xl leading-tight md:text-6xl">
                    Rwanda is waiting to be discovered.
                </h2>

                <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-[#E9DCC2]">
                    Find your next adventure, explore remarkable destinations
                    and create memories that stay with you forever.
                </p>

                <Link
                    to="/destinations"
                    className="mt-9 inline-flex items-center bg-[#e3c687] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#161007] transition duration-300 hover:bg-[#F5F0E5]"
                >
                    Start exploring <span className="ml-3 transition-transform group-hover:translate-x-1">→</span>
                </Link>
            </div>
        </section>
    )
}
