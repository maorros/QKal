import Header from "./components/Header";
import Hero from "./components/Hero";
import DemoVideo from "./components/DemoVideo";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import UseCaseExample from "./components/UseCaseExample";
import Download from "./components/Download";
import FirstRunGuide from "./components/FirstRunGuide";
import Story from "./components/Story";
import Testimonials from "./components/Testimonials";
import Support from "./components/Support";
import Feedback from "./components/Feedback";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <Hero />
        <DemoVideo />
        <HowItWorks />
        <Features />
        <UseCaseExample />
        <Download />
        <FirstRunGuide />
        <Story />
        <Testimonials />
        <Support />
        <Feedback />
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}
