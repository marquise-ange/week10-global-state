
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const budgetItems = [
  { category: 'Accommodation', description: 'Hotels and stays', amount: '180,000', percentage: 40 },
  { category: 'Transportation', description: 'Getting around Rwanda', amount: '100,000', percentage: 22 },
  { category: 'Activities', description: 'Tours and experiences', amount: '90,000', percentage: 20 },
  { category: 'Food & Dining', description: 'Meals and refreshments', amount: '55,000', percentage: 12 },
  { category: 'Other expenses', description: 'Shopping and extras', amount: '25,000', percentage: 6 },
]

export default function BudgetPage() {
  return (
    <>
      <Navbar variant="dark" />

      <main className="min-h-screen bg-[#F5F0E5] px-6 pb-24 pt-36 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
              PLAN YOUR JOURNEY
            </p>

            <h1 className="serif text-5xl leading-tight text-[#161007] md:text-6xl">
              Your trip, <span className="italic text-[#956838]">your budget.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#777064]">
              Get a clear picture of your travel expenses and plan a Rwanda
              experience that works for you.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <section>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="serif text-2xl text-[#161007]">Budget breakdown</h2>
                  <p className="mt-1 text-sm text-[#8A8173]">
                    An estimated breakdown of your trip expenses
                  </p>
                </div>

                <span className="border border-[#D8CDBB] px-4 py-2 text-xs tracking-wider text-[#5A4527]">
                  3-DAY TRIP
                </span>
              </div>

              <div className="border border-[#E3D9C8] bg-[#FAF8F2]">
                {budgetItems.map((item, index) => (
                  <div
                    key={item.category}
                    className={`p-6 ${
                      index !== budgetItems.length - 1
                        ? 'border-b border-[#E3D9C8]'
                        : ''
                    }`}
                  >
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <div>
                        <h3 className="text-sm font-semibold text-[#282116]">
                          {item.category}
                        </h3>
                        <p className="mt-1 text-xs text-[#8A8173]">
                          {item.description}
                        </p>
                      </div>

                      <p className="whitespace-nowrap text-sm font-semibold text-[#5A4527]">
                        RWF {item.amount}
                      </p>
                    </div>

                    <div className="h-1.5 overflow-hidden bg-[#E9E1D3]">
                      <div
                        className="h-full bg-[#8B7451]"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>

                    <p className="mt-2 text-right text-[10px] tracking-wider text-[#9A907F]">
                      {item.percentage}% OF BUDGET
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/itinerary"
                  className="border border-[#5A4527] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#5A4527] transition hover:bg-[#5A4527] hover:text-white"
                >
                  Back to itinerary
                </Link>

                <Link
                  to="/destinations"
                  className="px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#956838] transition hover:text-[#5A4527]"
                >
                  Explore destinations →
                </Link>
              </div>
            </section>

            <aside className="h-fit bg-[#211A10] p-8 text-[#F5F0E5]">
              <p className="text-xs uppercase tracking-[0.25em] text-[#C4A77B]">
                YOUR ESTIMATE
              </p>

              <h2 className="serif mt-5 text-4xl">450,000</h2>
              <p className="mt-2 text-sm text-[#C5BBAA]">Rwandan Francs (RWF)</p>

              <div className="my-8 border-t border-[#544838]" />

              <div className="space-y-5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#C5BBAA]">Trip duration</span>
                  <span>3 days</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-[#C5BBAA]">Destinations</span>
                  <span>3 places</span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-[#C5BBAA]">Activities</span>
                  <span>9 planned</span>
                </div>
              </div>

              <div className="my-8 border-t border-[#544838]" />

              <p className="text-xs leading-6 text-[#C5BBAA]">
                This is a sample travel estimate for planning purposes. Actual
                costs may vary depending on your choices and availability.
              </p>

              <Link
                to="/checkout"
                className="mt-8 block bg-[#C4A77B] px-5 py-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-[#211A10] transition hover:bg-[#E9DCC2]"
              >
                Continue to checkout →
              </Link>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
