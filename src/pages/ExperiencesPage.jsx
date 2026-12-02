
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const experiences = [
    {
        number: '01',
        category: 'WILDLIFE & SAFARI',
        title: 'Into the wild.',
        description:
            'Encounter Rwanda’s extraordinary wildlife, explore national parks and discover the beauty of nature up close.',
        image:
            'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85',
        location: 'Akagera & Volcanoes National Parks',
    },
    {
        number: '02',
        category: 'NATURE & ADVENTURE',
        title: 'Find your freedom.',
        description:
            'Walk through ancient forests, discover breathtaking landscapes and find adventure in Rwanda’s natural wonders.',
        image:
            'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1200&q=85',
        location: 'Nyungwe & Northern Rwanda',
    },
    {
        number: '03',
        category: 'CULTURE & HERITAGE',
        title: 'Discover our stories.',
        description:
            'Connect with local communities, experience traditional art and discover the stories behind Rwandan culture.',
        image:
            'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85',
        location: 'Across Rwanda',
    },
    {
        number: '04',
        category: 'LAKESIDE ESCAPES',
        title: 'Slow down by the water.',
        description:
            'Enjoy peaceful lakeside views, beautiful sunsets and unforgettable moments along Rwanda’s shores.',
        image:
            'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=85',
        location: 'Lake Kivu',
    },
]

export default function ExperiencesPage() {
    return (
        <>
            <Navbar variant="light" />

            <main className="bg-[#F5F0E5]">
                {/* Page Hero */}
                <section className="relative flex min-h-[75vh] items-center overflow-hidden bg-[#161007] px-6 py-32 text-white md:px-12 lg:px-20">
                    <img
                        src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2200&q=90"
                        alt="Beautiful green forest landscape"
                        className="absolute inset-0 h-full w-full object-cover opacity-55"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-[#161007]/80 via-[#161007]/40 to-transparent" />

                    <div className="relative z-10 mx-auto w-full max-w-7xl">
                        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#E9DCC2]">
                            Discover Rwanda differently
                        </p>

                        <h1 className="serif max-w-3xl text-5xl leading-tight md:text-7xl">
                            Experiences that
                            <br />
                            stay with you.
                        </h1>

                        <p className="mt-7 max-w-xl text-sm leading-8 text-white/80 md:text-base">
                            From unforgettable wildlife encounters to peaceful
                            lakeside escapes, discover experiences that make
                            every journey extraordinary.
                        </p>

                        <a
                            href="#experience-collection"
                            className="mt-9 inline-flex items-center gap-4 bg-[#E9DCC2] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#161007] transition hover:bg-white"
                        >
                            Explore experiences <span>→</span>
                        </a>
                    </div>
                </section>

                {/* Introduction */}
                <section className="px-6 py-24 md:px-12 lg:px-20">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
                            More than sightseeing
                        </p>

                        <h2 className="serif text-4xl leading-tight text-[#161007] md:text-5xl">
                            Make every moment part of your story.
                        </h2>

                        <p className="mt-7 text-sm leading-8 text-[#716958]">
                            Rwanda offers more than beautiful places.
                            It offers moments of discovery, connection,
                            adventure and inspiration. Find the experiences
                            that make your journey your own.
                        </p>
                    </div>
                </section>

                {/* Experience Collection */}
                <section
                    id="experience-collection"
                    className="scroll-mt-20 px-6 pb-24 md:px-12 lg:px-20"
                >
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-14 flex items-end justify-between gap-5">
                            <div>
                                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
                                    Find your adventure
                                </p>

                                <h2 className="serif text-4xl text-[#161007] md:text-5xl">
                                    Explore experiences.
                                </h2>
                            </div>

                            <span className="hidden text-xs uppercase tracking-widest text-[#716958] md:block">
                                04 ways to discover
                            </span>
                        </div>

                        <div className="space-y-16">
                            {experiences.map((experience, index) => (
                                <article
                                    key={experience.number}
                                    className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${index % 2 !== 0 ? 'md:[&>div:first-child]:order-2' : ''
                                        }`}
                                >
                                    <div className="group relative h-[340px] overflow-hidden md:h-[430px]">
                                        <img
                                            src={experience.image}
                                            alt={experience.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                        />

                                        <span className="absolute left-5 top-5 bg-[#F5F0E5] px-4 py-2 text-xs tracking-widest text-[#5A4527]">
                                            {experience.number}
                                        </span>
                                    </div>

                                    <div className="py-5 md:px-6">
                                        <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#956838]">
                                            {experience.category}
                                        </p>

                                        <h3 className="serif text-4xl leading-tight text-[#161007] md:text-5xl">
                                            {experience.title}
                                        </h3>

                                        <p className="mt-7 max-w-lg text-sm leading-8 text-[#716958]">
                                            {experience.description}
                                        </p>

                                        <p className="mt-6 border-t border-[#BCB29E] pt-5 text-xs uppercase tracking-widest text-[#5A4527]">
                                            {experience.location}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Closing CTA */}
                <section className="bg-[#E9DCC2] px-6 py-24 text-center md:px-12">
                    <div className="mx-auto max-w-3xl">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
                            Your next adventure awaits
                        </p>

                        <h2 className="serif text-4xl leading-tight text-[#161007] md:text-5xl">
                            Ready to discover Rwanda?
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#716958]">
                            Find a destination that speaks to you and start
                            planning a journey worth remembering.
                        </p>

                        <Link
                            to="/destinations"
                            className="mt-9 inline-flex items-center gap-4 bg-[#bd9a6a] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F0E5] transition hover:bg-[#9a681c]"
                        >
                            Explore destinations <span>→</span>
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    )
}
