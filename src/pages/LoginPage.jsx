
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

export default function LoginPage() {
    return (
        <>
            <Navbar variant="dark" />

            <main className="min-h-screen bg-[#F5F0E5] px-6 pb-20 pt-36">
                <div className="mx-auto grid max-w-6xl overflow-hidden border border-[#E3D9C8] bg-[#FAF8F2] md:grid-cols-2">

                    {/* Image section */}
                    <div className="relative hidden min-h-[650px] md:block">
                        <img
                            src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=90"
                            alt="Beautiful Rwandan landscape"
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-[#211A10]/45" />

                        <div className="absolute bottom-12 left-10 right-10 text-[#F5F0E5]">
                            <p className="text-xs uppercase tracking-[0.3em] text-[#E9DCC2]">
                                DISCOVER RWANDA
                            </p>
                            <h2 className="serif mt-4 text-4xl leading-tight">
                                Every journey begins with a single step.
                            </h2>
                            <p className="mt-4 max-w-sm text-sm leading-7 text-[#E5DED1]">
                                Sign in and continue exploring the beauty, culture and
                                unforgettable experiences of Rwanda.
                            </p>
                        </div>
                    </div>

                    {/* Login form */}
                    <div className="flex items-center justify-center px-7 py-16 md:px-12 lg:px-16">
                        <div className="w-full max-w-md">
                            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
                                WELCOME BACK
                            </p>

                            <h1 className="serif mt-4 text-4xl text-[#161007] md:text-5xl">
                                Sign in to <span className="italic text-[#956838]">Beyond.</span>
                            </h1>

                            <p className="mt-4 text-sm leading-7 text-[#8A8173]">
                                Your next Rwanda adventure is waiting for you.
                            </p>

                            <form className="mt-10 space-y-6">
                                <div>
                                    <label className="text-xs font-semibold text-[#5A4527]">
                                        Email address
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        className="mt-2 w-full border border-[#D8CDBB] bg-transparent px-4 py-4 text-sm outline-none transition focus:border-[#956838]"
                                    />
                                </div>

                                <div>
                                    <div className="flex justify-between gap-3">
                                        <label className="text-xs font-semibold text-[#5A4527]">
                                            Password
                                        </label>
                                        <button
                                            type="button"
                                            className="text-xs text-[#956838] hover:text-[#5A4527]"
                                        >
                                            Forgot password?
                                        </button>
                                    </div>

                                    <input
                                        type="password"
                                        placeholder="Enter your password"
                                        className="mt-2 w-full border border-[#D8CDBB] bg-transparent px-4 py-4 text-sm outline-none transition focus:border-[#956838]"
                                    />
                                </div>

                                <button
                                    type="button"
                                    className="w-full bg-[#5A4527] px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#F5F0E5] transition hover:bg-[#211A10]"
                                >
                                    Sign in →
                                </button>
                            </form>

                            <div className="my-8 flex items-center gap-4">
                                <div className="h-px flex-1 bg-[#E3D9C8]" />
                                <span className="text-xs text-[#9A907F]">OR</span>
                                <div className="h-px flex-1 bg-[#E3D9C8]" />
                            </div>

                            <button
                                type="button"
                                className="w-full border border-[#D8CDBB] px-6 py-4 text-xs font-semibold text-[#5A4527] transition hover:bg-[#F5F0E5]"
                            >
                                Continue with Google
                            </button>

                            <p className="mt-8 text-center text-sm text-[#8A8173]">
                                Don't have an account?{' '}
                                <Link
                                    to="/register"
                                    className="font-semibold text-[#956838] hover:text-[#5A4527]"
                                >
                                    Create account
                                </Link>
                            </p>

                            <Link
                                to="/"
                                className="mt-8 block text-center text-xs text-[#8A8173] hover:text-[#956838]"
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
