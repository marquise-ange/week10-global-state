
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const itineraryDays = [
    {
        day: 'DAY 01',
        date: 'Your first day',
        title: 'Arrival in Kigali',
        location: 'Kigali City',
        activities: [
            { time: '09:00 AM', name: 'Arrive and settle in Kigali' },
            { time: '12:00 PM', name: 'Discover local cuisine' },
            { time: '03:00 PM', name: 'Explore the city' },
        ],
    },
    {
        day: 'DAY 02',
        date: 'Your second day',
        title: 'Discover the mountains',
        location: 'Volcanoes National Park',
        activities: [
            { time: '08:00 AM', name: 'Explore the mountain surroundings' },
            { time: '11:00 AM', name: 'Enjoy the beautiful scenery' },
            { time: '02:00 PM', name: 'Discover local experiences' },
        ],
    },
    {
        day: 'DAY 03',
        date: 'Your third day',
        title: 'A peaceful lakeside escape',
        location: 'Lake Kivu',
        activities: [
            { time: '09:00 AM', name: 'Enjoy the lakeside views' },
            { time: '12:00 PM', name: 'Lunch by the water' },
            { time: '04:00 PM', name: 'Watch the sunset' },
        ],
    },
]

export default function ItineraryPage() {
    return (
        <>
            <Navbar variant="dark" />

            <main className="min-h-screen bg-[#F5F0E5]">
                {/* Header */}
                <section className="border-b border-[#BCB29E]/50 px-6 pb-12 pt-36 md:px-12 lg:px-20">
                    <div className="mx-auto max-w-7xl">
                        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
                            Your journey, your way
                        </p>

                        <h1 className="serif text-5xl leading-tight text-[#161007] md:text-6xl">
                            My travel itinerary.
                        </h1>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-[#716958]">
                            Bring your travel ideas together and create a journey
                            through Rwanda that is entirely your own.
                        </p>
                    </div>
                </section>

                {/* Main Planner */}
                <section className="px-6 py-16 md:px-12 lg:px-20">
                    <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_340px]">

                        {/* Itinerary */}
                        <div>
                            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#956838]">
                                        Your trip plan
                                    </p>

                                    <h2 className="serif mt-2 text-3xl text-[#161007]">
                                        A journey through Rwanda
                                    </h2>
                                </div>

                                <span className="w-fit border border-[#BCB29E] px-4 py-2 text-[10px] uppercase tracking-widest text-[#5A4527]">
                                    3 days · 3 destinations
                                </span>
                            </div>

                            <div className="space-y-8">
                                {itineraryDays.map((day) => (
                                    <article
                                        key={day.day}
                                        className="border border-[#BCB29E]/60 bg-white/40 p-6 md:p-8"
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#BCB29E]/50 pb-5">
                                            <div>
                                                <p className="text-[10px] font-semibold tracking-[0.25em] text-[#956838]">
                                                    {day.day}
                                                </p>

                                                <h3 className="serif mt-2 text-2xl text-[#161007]">
                                                    {day.title}
                                                </h3>

                                                <p className="mt-2 text-xs text-[#716958]">
                                                    {day.location}
                                                </p>
                                            </div>

                                            <span className="text-xs text-[#956838]">
                                                {day.date}
                                            </span>
                                        </div>

                                        <div className="mt-6 space-y-6">
                                            {day.activities.map((activity) => (
                                                <div
                                                    key={activity.time}
                                                    className="flex gap-5"
                                                >
                                                    <span className="w-20 shrink-0 text-[10px] font-semibold tracking-wider text-[#956838]">
                                                        {activity.time}
                                                    </span>

                                                    <p className="text-sm text-[#5A4527]">
                                                        {activity.name}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </article>
                                ))}
                            </div>

                            <button
                                type="button"
                                className="mt-8 w-full border border-dashed border-[#956838] px-6 py-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#5A4527] transition hover:bg-[#E9DCC2]"
                            >
                                + Add another day
                            </button>
                        </div>

                        {/* Trip Summary */}
                        <aside>
                            <div className="sticky top-8 bg-[#161007] p-7 text-[#F5F0E5]">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#BCB29E]">
                                    Your trip overview
                                </p>

                                <h3 className="serif mt-4 text-3xl">
                                    Rwanda escape.
                                </h3>

                                <div className="mt-8 space-y-6 border-t border-white/20 pt-7">
                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest text-[#BCB29E]">
                                            Duration
                                        </p>
                                        <p className="mt-2 text-lg">3 days</p>
                                    </div>

                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest text-[#BCB29E]">
                                            Destinations
                                        </p>
                                        <p className="mt-2 text-sm leading-7">
                                            Kigali, Volcanoes National Park,
                                            Lake Kivu
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest text-[#BCB29E]">
                                            Planned activities
                                        </p>
                                        <p className="mt-2 text-lg">9 activities</p>
                                    </div>
                                </div>

                                <div className="mt-8 border-t border-white/20 pt-7">
                                    <p className="text-[10px] uppercase tracking-widest text-[#BCB29E]">
                                        Estimated budget
                                    </p>

                                    <p className="serif mt-3 text-3xl">
                                        RWF 450,000
                                    </p>

                                    <p className="mt-2 text-xs text-[#BCB29E]">
                                        Sample estimate
                                    </p>
                                </div>

                                <Link
                                    to="/budget"
                                    className="mt-8 flex w-full items-center justify-center bg-[#E9DCC2] px-5 py-4 text-xs font-semibold uppercase tracking-widest text-[#161007] transition hover:bg-white"
                                >
                                    View trip budget →
                                </Link>
                            </div>
                        </aside>
                    </div>
                </section>

                {/* Bottom CTA */}
                <section className="bg-[#E9DCC2] px-6 py-16 text-center md:px-12">
                    <h2 className="serif text-3xl text-[#161007] md:text-4xl">
                        Every great journey starts with a plan.
                    </h2>

                    <Link
                        to="/destinations"
                        className="mt-7 inline-flex bg-[#5A4527] px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#161007]"
                    >
                        Discover destinations →
                    </Link>
                </section>
            </main>

            <Footer />
        </>
    )
}
