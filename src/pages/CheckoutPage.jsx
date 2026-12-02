
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

export default function CheckoutPage() {
  return (
    <>
      <Navbar variant="dark" />

      <main className="min-h-screen bg-[#F5F0E5] px-6 pb-24 pt-36 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#956838]">
              THE FINAL STEP
            </p>

            <h1 className="serif text-5xl leading-tight text-[#161007] md:text-6xl">
              Almost <span className="italic text-[#956838]">there.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#777064]">
              Review your journey and prepare for an unforgettable experience
              discovering Rwanda.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
            <section className="space-y-8">
              {/* Traveller information */}
              <div className="border border-[#E3D9C8] bg-[#FAF8F2] p-7 md:p-9">
                <div className="mb-7">
                  <p className="mb-2 text-xs tracking-[0.2em] text-[#956838]">
                    01 — YOUR DETAILS
                  </p>
                  <h2 className="serif text-2xl text-[#161007]">
                    Traveller information
                  </h2>
                  <p className="mt-2 text-sm text-[#8A8173]">
                    Tell us who will be joining this journey.
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <label className="text-xs font-semibold text-[#5A4527]">
                    First name
                    <input
                      type="text"
                      placeholder="Enter first name"
                      className="mt-2 w-full border border-[#D8CDBB] bg-transparent px-4 py-3 text-sm outline-none transition focus:border-[#956838]"
                    />
                  </label>

                  <label className="text-xs font-semibold text-[#5A4527]">
                    Last name
                    <input
                      type="text"
                      placeholder="Enter last name"
                      className="mt-2 w-full border border-[#D8CDBB] bg-transparent px-4 py-3 text-sm outline-none transition focus:border-[#956838]"
                    />
                  </label>

                  <label className="text-xs font-semibold text-[#5A4527]">
                    Email address
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="mt-2 w-full border border-[#D8CDBB] bg-transparent px-4 py-3 text-sm outline-none transition focus:border-[#956838]"
                    />
                  </label>

                  <label className="text-xs font-semibold text-[#5A4527]">
                    Phone number
                    <input
                      type="tel"
                      placeholder="+250 7XX XXX XXX"
                      className="mt-2 w-full border border-[#D8CDBB] bg-transparent px-4 py-3 text-sm outline-none transition focus:border-[#956838]"
                    />
                  </label>
                </div>
              </div>

              {/* Payment method */}
              <div className="border border-[#E3D9C8] bg-[#FAF8F2] p-7 md:p-9">
                <div className="mb-7">
                  <p className="mb-2 text-xs tracking-[0.2em] text-[#956838]">
                    02 — PAYMENT
                  </p>
                  <h2 className="serif text-2xl text-[#161007]">
                    Payment method
                  </h2>
                  <p className="mt-2 text-sm text-[#8A8173]">
                    Choose how you would prefer to pay.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4 border border-[#956838] bg-[#F5F0E5] p-5">
                    <span className="flex size-5 items-center justify-center rounded-full border border-[#956838]">
                      <span className="size-2.5 rounded-full bg-[#956838]" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#282116]">
                        Mobile Money
                      </p>
                      <p className="mt-1 text-xs text-[#8A8173]">
                        MTN MoMo or Airtel Money
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 border border-[#E3D9C8] p-5">
                    <span className="size-5 rounded-full border border-[#BDB19D]" />
                    <div>
                      <p className="text-sm font-semibold text-[#282116]">
                        Bank card
                      </p>
                      <p className="mt-1 text-xs text-[#8A8173]">
                        Debit or credit card
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-xs leading-6 text-[#8A8173]">
                  Payment options shown here are for the UI prototype. No
                  payment will be processed at this stage.
                </p>
              </div>

              {/* Final note */}
              <div className="border border-[#E3D9C8] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#956838]">
                  A NOTE BEFORE YOU GO
                </p>
                <p className="mt-3 text-sm leading-7 text-[#777064]">
                  Your Rwanda adventure is waiting. Review your trip details
                  carefully before proceeding.
                </p>
              </div>
            </section>

            {/* Booking summary */}
            <aside className="h-fit bg-[#211A10] p-8 text-[#F5F0E5]">
              <p className="text-xs uppercase tracking-[0.25em] text-[#C4A77B]">
                YOUR JOURNEY
              </p>

              <h2 className="serif mt-4 text-3xl">
                Rwanda, <span className="italic">your way.</span>
              </h2>

              <div className="my-7 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85"
                  alt="Beautiful landscape in Rwanda"
                  className="h-48 w-full object-cover"
                />
              </div>

              <div className="space-y-5">
                <div>
                  <p className="text-xs text-[#BDB19D]">DESTINATIONS</p>
                  <p className="mt-2 text-sm leading-6">
                    Kigali · Volcanoes National Park · Lake Kivu
                  </p>
                </div>

                <div className="border-t border-[#544838] pt-5">
                  <p className="text-xs text-[#BDB19D]">TRIP DURATION</p>
                  <p className="mt-2 text-sm">3 days / 2 nights</p>
                </div>

                <div className="border-t border-[#544838] pt-5">
                  <p className="text-xs text-[#BDB19D]">PLANNED ACTIVITIES</p>
                  <p className="mt-2 text-sm">9 activities</p>
                </div>
              </div>

              <div className="my-8 border-t border-[#544838]" />

              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-[#C5BBAA]">Estimated total</span>
                <span className="serif text-2xl">450,000</span>
              </div>

              <p className="mt-2 text-right text-xs text-[#C5BBAA]">
                Rwandan Francs (RWF)
              </p>

              <button
                type="button"
                className="mt-8 w-full bg-[#C4A77B] px-5 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#211A10] transition hover:bg-[#E9DCC2]"
              >
                Confirm booking →
              </button>

              <p className="mt-5 text-center text-xs leading-6 text-[#BDB19D]">
                Booking confirmation and payment functionality will be
                connected in a later development stage.
              </p>

              <Link
                to="/budget"
                className="mt-6 block text-center text-xs text-[#C4A77B] transition hover:text-white"
              >
                ← Return to your budget
              </Link>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
