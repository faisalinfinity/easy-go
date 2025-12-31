import Navbar from '../components/navbar'
import { Banner } from '../components/banner'
import { HowItWork } from '../components/how-it-work'
import Benefits from '../components/benefits'
import Testimonials from '../components/testimonials'
import BottomBanner from '../components/bottom-banner'
import { Footer } from '../components/footer'

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="sticky top-0 z-40 bg-white/60 backdrop-blur-md">
        <Navbar />
      </header>

      <main className="flex-1">
        <Banner />
        <HowItWork />
        <div className="py-12 px-4 md:px-8 lg:px-16">
          <Benefits />
        </div>
        <Testimonials />
        <BottomBanner />
      </main>

      <Footer />
    </div>
  )
}

export default LandingPage
