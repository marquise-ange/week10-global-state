import { Link } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'

const destinations = [
    {
        name: 'Volcanoes National Park',
        location: 'Musanze · Northern Province',
        category: 'Wildlife',
        description: 'Discover magnificent volcanoes, mountain forests and unforgettable wildlife.',
        image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1000&q=85',
    },
    {
        name: 'Lake Kivu',
        location: 'Western Province',
        category: 'Nature',
        description: 'Enjoy peaceful lakeside views, beautiful sunsets and relaxing escapes.',
        image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85',
    },
    {
        name: 'Nyungwe Forest',
        location: 'Southern Province',
        category: 'Adventure',
        description: 'Explore a remarkable rainforest filled with biodiversity and natural beauty.',
        image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1000&q=85',
    },
    {
        name: 'Kigali',
        location: 'Kigali City',
        category: 'Culture',
        description: 'Experience Rwanda’s vibrant capital, culture, food and city life.',
        image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85',
    },
    {
        name: 'Akagera National Park',
        location: 'Eastern Province',
        category: 'Wildlife',
        description: 'Discover open savannah landscapes, lakes and incredible wildlife.',
        image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=85',
    },
    {
        name: 'Lake Burera',
        location: 'Northern Province',
        category: 'Nature',
        description: 'Find quiet moments surrounded by hills, water and beautiful scenery.',
        image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85',
    },
]

export default function DestinationsPage() {
    return (
        <>
            <Navbar variant="dark" />

            <main className="min-h-screen bg-[#F5F0E5]">
                <section className="px-6 pb-16 pt-24 md:px-12 lg:px-20">
                    <div className="mx-auto max-w-7xl">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
                            Explore the land of a thousand hills
                        </p>

                        <div className="grid gap-8 md:grid-cols-2 md:items-end">
                            <h1 className="serif text-5xl leading-tight text-[#161007] md:text-7xl">
                                Find your next
                                <br />
                                <span className="italic">destination.</span>
                            </h1>

                            <p className="max-w-lg text-sm leading-8 text-[#716958]">
                                From beautiful lakes and ancient forests to vibrant cities
                                and extraordinary wildlife, discover the places that make
                                Rwanda unforgettable.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="px-6 pb-24 md:px-12 lg:px-20">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#BCB29E] py-5">
                            <p className="text-xs uppercase tracking-[0.2em] text-[#5A4527]">
                                Discover Rwanda
                            </p>

                            <p className="text-xs text-[#716958]">
                                06 places to inspire your journey
                            </p>
                        </div>

                        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                            {destinations.map((destination, index) => (
                                <article key={destination.name} className="group">
                                    <div className="relative h-[360px] overflow-hidden">
                                        <img
                                            src={destination.image}
                                            alt={destination.name}
                                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                        />

                                        <span className="absolute left-5 top-5 bg-[#F5F0E5] px-4 py-2 text-[10px] uppercase tracking-widest text-[#5A4527]">
                                            {destination.category}
                                        </span>
                                    </div>

                                    <div className="pt-6">
                                        <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-[#956838]">
                                            {destination.location}
                                        </p>

                                        <h2 className="serif text-2xl text-[#161007]">
                                            {destination.name}
                                        </h2>

                                        <p className="mt-3 text-sm leading-7 text-[#716958]">
                                            {destination.description}
                                        </p>

                                        <Link
                                            to="/destinations"
                                            className="mt-5 inline-flex items-center gap-3 border-b border-[#956838] pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5A4527]"
                                        >
                                            Discover more <span>→</span>
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    )
}