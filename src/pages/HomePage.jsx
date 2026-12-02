import Hero from '../components/home/Hero'
import WelcomeSection from '../components/home/WelcomeSection'
import FeaturedDestinations from '../components/home/FeaturedDestinations'
import ExperiencesSection from '../components/home/ExperiencesSection'
import DiscoverSection from '../components/home/DiscoverSection'
import TravelInspiration from '../components/home/TravelInspiration'
import CallToAction from '../components/home/CallToAction'
import Footer from '../components/layout/Footer'

export default function HomePage() {
    return (
        <>
            <main>
                <Hero />
                <WelcomeSection />
                <FeaturedDestinations />
                <ExperiencesSection />
                <DiscoverSection />
                <TravelInspiration />
                <CallToAction />
            </main>

            <Footer />
        </>
    )
}