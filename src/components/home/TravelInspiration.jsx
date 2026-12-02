
const stories = [
    {
        category: 'TRAVEL GUIDE',
        title: 'A first-time traveller’s guide to Rwanda',
        description: 'Everything you need to know before beginning your Rwandan adventure.',
        image:
            'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=85',
    },
    {
        category: 'NATURE',
        title: 'Finding peace in Rwanda’s natural beauty',
        description: 'Discover peaceful escapes surrounded by remarkable landscapes.',
        image:
            'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85',
    },
    {
        category: 'CULTURE',
        title: 'Experience the heart of Rwandan culture',
        description: 'Explore traditions, local experiences and stories worth sharing.',
        image:
            'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85',
    },
]

export default function TravelInspiration() {
    return (
        <section
            id="inspiration"
            className="scroll-mt-20 bg-[#F5F0E5] px-6 py-24 md:px-12 lg:px-20"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
                            Stories & inspiration
                        </p>

                        <h2 className="serif text-4xl text-[#161007] md:text-5xl">
                            Before you begin your journey.
                        </h2>
                    </div>

                    <p className="max-w-sm text-sm leading-7 text-[#716958]">
                        Get inspired, discover new ideas and prepare for
                        meaningful experiences across Rwanda.
                    </p>
                </div>

                <div className="grid gap-10 md:grid-cols-3">
                    {stories.map((story) => (
                        <article key={story.title} className="group">
                            <div className="h-[260px] overflow-hidden">
                                <img
                                    src={story.image}
                                    alt={story.title}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                />
                            </div>

                            <div className="pt-6">
                                <p className="text-[10px] font-semibold tracking-[0.25em] text-[#956838]">
                                    {story.category}
                                </p>

                                <h3 className="serif mt-4 text-2xl leading-snug text-[#161007]">
                                    {story.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[#716958]">
                                    {story.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}
