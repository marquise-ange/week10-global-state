
import { Link } from 'react-router-dom'

const destinations = [
    {
        number: '01',
        name: 'Volcanoes National Park',
        location: 'Musanze, Northern Province',
        description: 'Discover mist-covered mountains and unforgettable wildlife encounters.',
        image:
            'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85',
    },
    {
        number: '02',
        name: 'Lake Kivu',
        location: 'Western Province',
        description: 'Experience peaceful shores, beautiful sunsets and lakeside escapes.',
        image:
            'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85',
    },
    {
        number: '03',
        name: 'Nyungwe Forest',
        location: 'Southern Province',
        description: 'Explore ancient rainforests and breathtaking natural scenery.',
        image:
            'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85',
    },
]

export default function FeaturedDestinations() {
    return (
        <section
            id="destinations"
            className="scroll-mt-20 bg-[#E9DCC2] px-6 py-24 md:px-12 lg:px-20"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
                            Places worth discovering
                        </p>

                        <h2 className="serif max-w-xl text-4xl leading-tight text-[#161007] md:text-5xl">
                            Explore the beauty of Rwanda.
                        </h2>
                    </div>

                    <p className="max-w-sm text-sm leading-7 text-[#716958]">
                        Every destination has something special to offer.
                        Find the places that make your journey unforgettable.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {destinations.map((destination) => (
                        <article key={destination.number} className="group">
                            <div className="relative h-[390px] overflow-hidden">
                                <img
                                    src={destination.image}
                                    alt={destination.name}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                />

                                <span className="absolute left-5 top-5 bg-[#F5F0E5] px-4 py-2 text-xs tracking-widest text-[#5A4527]">
                                    {destination.number}
                                </span>
                            </div>

                            <div className="pt-6">
                                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#956838]">
                                    {destination.location}
                                </p>

                                <h3 className="serif text-2xl text-[#161007]">
                                    {destination.name}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[#716958]">
                                    {destination.description}
                                </p>

                                <Link
                                    to="/destinations"
                                    className="mt-5 inline-flex items-center gap-3 border-b border-[#956838] pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5A4527] transition-all hover:gap-5"
                                >
                                    Discover destination <span>→</span>
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-14 text-center">
                    <Link
                        to="/destinations"
                        className="inline-flex items-center gap-4 border border-[#5A4527] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#5A4527] transition hover:bg-[#5A4527] hover:text-[#F5F0E5]"
                    >
                        Explore all destinations <span>→</span>
                    </Link>
                </div>
            </div>
        </section>
    )
}
