import { Link } from 'react-router-dom'

export default function WelcomeSection() {
    return (
        <section className="bg-[#F5F0E5] px-6 py-24 md:px-12 lg:px-20">
            <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
                <div>
                    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
                        The land of a thousand hills
                    </p>

                    <h2 className="serif max-w-xl text-4xl leading-tight text-[#161007] md:text-5xl">
                        Discover a place where every journey tells a story.
                    </h2>

                    <p className="mt-7 max-w-lg text-sm leading-8 text-[#716958]">
                        From breathtaking landscapes and ancient forests to vibrant
                        culture and unforgettable encounters, Rwanda invites you to
                        experience something extraordinary.
                    </p>

                    <p className="mt-4 max-w-lg text-sm leading-8 text-[#716958]">
                        Whether you seek adventure, relaxation, or meaningful
                        discoveries, your next story begins here.
                    </p>

                    <Link
                        to="/destinations"
                        className="mt-8 inline-flex items-center gap-3 border-b border-[#956838] pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#5A4527] transition hover:gap-5"
                    >
                        Explore Rwanda <span>→</span>
                    </Link>
                </div>

                <div className="relative">
                    <img
                        src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85"
                        alt="Beautiful African landscape"
                        className="h-[420px] w-full rounded-sm object-cover md:h-[500px]"
                    />

                    <div className="absolute -bottom-7 -left-5 hidden bg-[#E9DCC2] px-8 py-6 md:block">
                        <p className="serif text-4xl text-[#5A4527]">01</p>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#716958]">
                            One beautiful country
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}