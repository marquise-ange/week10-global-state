
export default function DiscoverSection() {
    return (
        <section
            id="about"
            className="scroll-mt-20 bg-[#161007] px-6 py-24 text-[#F5F0E5] md:px-12 lg:px-20"
        >
            <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

                <div className="group relative overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85"
                        alt="Golden sunrise over a beautiful natural landscape"
                        loading="lazy"
                        className="h-[450px] w-full object-cover transition duration-700 group-hover:scale-105 md:h-[560px]"
                    />

                    <p className="absolute bottom-5 left-5 bg-[#F5F0E5] px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-[#5A4527]">
                        Rwanda, Africa
                    </p>
                </div>

                <div className="md:pl-8">
                    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#BCB29E]">
                        More than a destination
                    </p>

                    <h2 className="serif text-4xl leading-tight md:text-5xl">
                        A thousand hills.
                        <br />
                        A thousand stories.
                    </h2>

                    <p className="mt-8 text-sm leading-8 text-[#BCB29E]">
                        Rwanda is a country of remarkable contrasts. From its rolling
                        green hills and peaceful lakes to its lively cities and rich
                        cultural heritage, every corner offers a new perspective.
                    </p>

                    <p className="mt-5 text-sm leading-8 text-[#BCB29E]">
                        Take your time, meet its people, discover its traditions and
                        experience the beauty that makes Rwanda unforgettable.
                    </p>

                    <div className="mt-10 grid grid-cols-2 gap-8 border-t border-white/20 pt-8">
                        <div>
                            <p className="serif text-3xl">01</p>
                            <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#BCB29E]">
                                Endless discoveries
                            </p>
                        </div>

                        <div>
                            <p className="serif text-3xl">02</p>
                            <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#BCB29E]">
                                Unforgettable moments
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}
