import Hero from "./components/Hero";
import OurStory from "./components/OurStory";
import Details from "./components/Details";
import RSVP from "./components/RSVP";
import Footer from "./components/Footer";
import './globals.css';
export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-accent selection:text-white">
      <Hero />
      <OurStory />
      <Details />
      <RSVP />
      <Footer />
    </main>
  );
}
