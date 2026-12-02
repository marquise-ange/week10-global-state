
const experiences = [
    {
        number: '01',
        title: 'Wildlife & Safari',
        subtitle: 'Into the wild',
        image:
            'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=85',
    },
    {
        number: '02',
        title: 'Nature & Adventure',
        subtitle: 'Find your freedom',
        image:
            'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1000&q=85',
    },
    {
        number: '03',
        title: 'Culture & Heritage',
        subtitle: 'Discover our stories',
        image:
            'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85',
    },
]

export default function ExperiencesSection() {
    return (
        <section
            id="experiences"
            className="scroll-mt-20 bg-[#F5F0E5] px-6 py-24 md:px-12 lg:px-20"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-14 text-center">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
                        Experience something extraordinary
                    </p>

                    <h2 className="serif text-4xl text-[#161007] md:text-5xl">
                        Find your kind of adventure.
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#716958]">
                        From unforgettable wildlife encounters to rich cultural
                        experiences, discover Rwanda in your own way.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {experiences.map((experience) => (
                        <article
                            key={experience.number}
                            className="group relative h-[430px] overflow-hidden"
                        >
                            <img
                                src={experience.image}
                                alt={experience.title}
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent transition duration-500 group-hover:from-black/85" />

                            <div className="absolute bottom-0 left-0 p-7 text-white">
                                <p className="mb-3 text-[10px] uppercase tracking-[0.25em] text-[#E9DCC2]">
                                    {experience.subtitle}
                                </p>

                                <h3 className="serif text-3xl">
                                    {experience.title}
                                </h3>

                                <span className="mt-5 inline-block text-xs tracking-widest transition-all duration-300 group-hover:translate-x-2">
                                    EXPLORE EXPERIENCE →
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
