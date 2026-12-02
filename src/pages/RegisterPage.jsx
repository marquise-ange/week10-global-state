
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

export default function RegisterPage() {
    return (
        <>
            <Navbar variant="dark" />

            <main className="min-h-screen bg-[#F5F0E5] px-6 pb-20 pt-36">
                <div className="mx-auto grid max-w-6xl overflow-hidden border border-[#E3D9C8] bg-[#FAF8F2] md:grid-cols-2">

                    {/* Image section */}
                    <div className="relative hidden min-h-[750px] md:block">
                        <img
                            src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=90"
                            alt="Beautiful Rwanda landscape"
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-[#211A10]/45" />

                        <div className="absolute bottom-12 left-10 right-10 text-[#F5F0E5]">
                            <p className="text-xs uppercase tracking-[0.3em] text-[#E9DCC2]">
                                YOUR JOURNEY STARTS HERE
                            </p>

                            <h2 className="serif mt-4 text-4xl leading-tight">
                                The world is waiting. Start with Rwanda.
                            </h2>

                            <p className="mt-4 max-w-sm text-sm leading-7 text-[#E5DED1]">
                                Create your account and discover extraordinary places,
                                meaningful experiences and unforgettable adventures.
                            </p>
                        </div>
                    </div>

                    {/* Registration form */}
                    <div className="flex items-center justify-center px-7 py-16 md:px-12 lg:px-16">
                        <div className="w-full max-w-md">
                            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
                                JOIN THE JOURNEY
                            </p>

                            <h1 className="serif mt-4 text-4xl text-[#161007] md:text-5xl">
                                Create your <span className="italic text-[#956838]">account.</span>
                            </h1>

                            <p className="mt-4 text-sm leading-7 text-[#8A8173]">
                                Join Beyond and start planning your Rwanda adventure.
                            </p>

                            <form className="mt-9 space-y-5">
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className="text-xs font-semibold text-[#5A4527]">
                                            First name
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="First name"
                                            className="mt-2 w-full border border-[#D8CDBB] bg-transparent px-4 py-3.5 text-sm outline-none transition focus:border-[#956838]"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-xs font-semibold text-[#5A4527]">
                                            Last name
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Last name"
                                            className="mt-2 w-full border border-[#D8CDBB] bg-transparent px-4 py-3.5 text-sm outline-none transition focus:border-[#956838]"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-[#5A4527]">
                                        Email address
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        className="mt-2 w-full border border-[#D8CDBB] bg-transparent px-4 py-3.5 text-sm outline-none transition focus:border-[#956838]"
                                    />
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-[#5A4527]">
                                        Phone number
                                    </label>
                                    <input
                                        type="tel"
                                        placeholder="+250 7XX XXX XXX"
                                        className="mt-2 w-full border border-[#D8CDBB] bg-transparent px-4 py-3.5 text-sm outline-none transition focus:border-[#956838]"
                                    />
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-[#5A4527]">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        placeholder="Create a password"
                                        className="mt-2 w-full border border-[#D8CDBB] bg-transparent px-4 py-3.5 text-sm outline-none transition focus:border-[#956838]"
                                    />
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-[#5A4527]">
                                        Confirm password
                                    </label>
                                    <input
                                        type="password"
                                        placeholder="Confirm your password"
                                        className="mt-2 w-full border border-[#D8CDBB] bg-transparent px-4 py-3.5 text-sm outline-none transition focus:border-[#956838]"
                                    />
                                </div>

                                <label className="flex items-start gap-3 text-xs leading-6 text-[#8A8173]">
                                    <input
                                        type="checkbox"
                                        className="mt-1 accent-[#5A4527]"
                                    />
                                    <span>
                                        I agree to the terms of service and privacy policy.
                                    </span>
                                </label>

                                <button
                                    type="button"
                                    className="w-full bg-[#5A4527] px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#F5F0E5] transition hover:bg-[#211A10]"
                                >
                                    Create account →
                                </button>
                            </form>

                            <p className="mt-8 text-center text-sm text-[#8A8173]">
                                Already have an account?{' '}
                                <Link
                                    to="/login"
                                    className="font-semibold text-[#956838] hover:text-[#5A4527]"
                                >
                                    Sign in
                                </Link>
                            </p>

                            <Link
                                to="/"
                                className="mt-7 block text-center text-xs text-[#8A8173] hover:text-[#956838]"
                            >
                                ← Back to homepage
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    )
}
