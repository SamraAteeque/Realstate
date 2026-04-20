import Hero from "@/components/home/Hero";
import Navbar from "@/components/common/Navbar";
import PropertyCard from "@/components/home/PropertyCard";
import ParallaxSection from "@/components/home/ParallaxSection";
import AboutSection from "@/components/home/AboutSection";
import MarqueeSection from "@/components/home/MarqueeSection";
import ServicesSection from "@/components/home/ServicesSection";
import StatsSection from "@/components/home/StatsSection";
import TestimonialSection from "@/components/home/TestimonialSection";
import JournalSection from "@/components/home/JournalSection";
import NewsletterSection from "@/components/home/NewsletterSection";
import RevealOnScroll from "@/components/common/RevealOnScroll";

const FEATURED_PROPERTIES = [
  {
    title: "The Obsidian Villa",
    location: "Zurich, Switzerland",
    price: "$12,500,000",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2070",
    beds: 6,
    baths: 7,
    sqft: "12,000 sqft",
  },
  {
    title: "Azure Horizon",
    location: "Mykonos, Greece",
    price: "$8,900,000",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2075",
    beds: 5,
    baths: 5,
    sqft: "8,500 sqft",
  },
  {
    title: "Ethereal Heights",
    location: "Aspen, USA",
    price: "$15,200,000",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=1984",
    beds: 7,
    baths: 8,
    sqft: "15,000 sqft",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <AboutSection />

      {/* Marquee Banner */}
      <MarqueeSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Featured Properties Area */}
      <section className="py-24 md:py-32 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
            <RevealOnScroll>
              <h2 className="text-accent text-xs uppercase tracking-[0.4em] mb-4 flex items-center gap-4">
                <span className="w-8 md:w-12 h-px bg-accent"></span>
                Curated Collection
              </h2>
              <h3 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white">Featured Estates</h3>
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
              <button className="pb-2 border-b border-accent text-[10px] md:text-xs uppercase tracking-widest text-accent hover:text-white hover:border-white transition-colors mt-4 md:mt-0">
                Explore All Properties
              </button>
            </RevealOnScroll>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
            {FEATURED_PROPERTIES.map((property, index) => (
              <PropertyCard key={index} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Parallax Experience */}
      <ParallaxSection
        image="/Home/home2.jpg"
        title="Harmonizing Nature and Architecture"
        subtitle="The Philosophy"
      />

      <ParallaxSection
        image="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=2071"
        title="Timeless Interiors for Modern Life"
        subtitle="Exquisite Design"
        reverse
      />

      {/* Journal & Market Insights */}
      <JournalSection />

      {/* Testimonials */}
      <TestimonialSection />

      {/* Exclusive Registry / Newsletter */}
      <NewsletterSection />
    </main>
  );
}
