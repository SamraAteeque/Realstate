import Navbar from "@/components/common/Navbar";
import RevealOnScroll from "@/components/common/RevealOnScroll";
import ServicesSection from "@/components/home/ServicesSection";
import Image from "next/image";

export default function ServicesPage() {
    return (
        <main className="relative min-h-screen bg-background text-foreground">
            <Navbar />
            <div className="h-32 w-full"></div> {/* Spacer for fixed Navbar */}

            {/* Page Header */}
            <section className="px-6 md:px-12 py-12 md:py-16 relative overflow-hidden">
                <div className="max-w-screen-2xl mx-auto relative z-10">
                    <RevealOnScroll>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-10 tracking-tight leading-tight md:leading-snug">
                            Bespoke <span className="text-accent italic">Services</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted max-w-2xl font-sans leading-relaxed">
                            Delivering an unparalleled standard of discretion and expertise across every facet of ultra-luxury real estate acquisition and management.
                        </p>
                    </RevealOnScroll>
                </div>
            </section>

            {/* Overview Visual */}
            <section className="px-6 md:px-12 pb-48">
                <div className="max-w-screen-2xl mx-auto h-[50vh] min-h-[400px] relative rounded-sm overflow-hidden mb-48">
                    <RevealOnScroll delay={0.2} className="w-full h-full relative group">
                        <Image
                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2070"
                            alt="Luxury service experience"
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-105 group-hover:grayscale"
                        />
                        <div className="absolute inset-0 bg-background/20 group-hover:bg-background/40 transition-colors duration-500"></div>
                        <div className="absolute bottom-12 left-12 max-w-md">
                            <span className="text-xs uppercase tracking-[0.4em] text-accent mb-6 block">Our Philosophy</span>
                            <h3 className="text-3xl font-serif text-white leading-snug">
                                True luxury is defined by the absolute elevation of experience.
                            </h3>
                        </div>
                    </RevealOnScroll>
                </div>

                {/* Services Grid (Reusing home section but without the huge padding) */}
                <div className="-mt-32">
                    <ServicesSection />
                </div>
            </section>

            {/* Deep Dive Sections */}
            <section className="bg-surface overflow-hidden">
                {/* Brokerage */}
                <div className="flex flex-col lg:flex-row w-full min-h-[60vh]">
                    <div className="w-full lg:w-1/2 relative min-h-[400px]">
                        <Image
                            src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=2070"
                            alt="Brokerage Services"
                            fill
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                        />
                    </div>
                    <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative">
                        <RevealOnScroll className="max-w-lg z-10 w-full">
                            <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-accent mb-6 sm:mb-8 block">01 /// Private Brokerage</span>
                            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-6 sm:mb-10 leading-tight">Unrivaled Market Access</h3>
                            <p className="text-muted text-base sm:text-lg mb-8 sm:mb-12 leading-relaxed">
                                Our brokerage division operates strictly on a private advisory basis. We do not merely list properties; we orchestrate strategic acquisitions and discreet dispositions for the world&apos;s most influential individuals, ensuring complete anonymity.
                            </p>
                            <ul className="flex flex-col gap-4 sm:gap-6 border-l border-white/10 pl-6 text-xs sm:text-sm uppercase tracking-[0.2em] text-white/80">
                                <li className="py-1">Global Market Analysis</li>
                                <li className="py-1 border-t border-white/5 pt-3 sm:pt-4">Discreet Listings</li>
                                <li className="py-1 border-t border-white/5 pt-3 sm:pt-4">Strategic Negotiation</li>
                            </ul>
                        </RevealOnScroll>
                    </div>
                </div>

                {/* Concierge */}
                <div className="flex flex-col lg:flex-row-reverse w-full min-h-[60vh] bg-background">
                    <div className="w-full lg:w-1/2 relative min-h-[400px]">
                        <Image
                            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2070"
                            alt="Concierge Services"
                            fill
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                        />
                    </div>
                    <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative">
                        <div className="absolute top-1/2 right-[10%] -translate-y-1/2 text-[8rem] sm:text-[10rem] lg:text-[15rem] font-serif text-white/[0.02] whitespace-nowrap hidden md:block -z-0 pointer-events-none select-none">
                            Lifestyle
                        </div>
                        <RevealOnScroll className="max-w-lg z-10 w-full">
                            <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-accent mb-6 sm:mb-8 block">02 /// Concierge Strategy</span>
                            <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-6 sm:mb-10 leading-tight">Beyond Real Estate</h3>
                            <p className="text-muted text-base sm:text-lg mb-8 sm:mb-12 leading-relaxed">
                                A home is the foundation of a lifestyle. Our concierge team goes beyond the transaction, offering bespoke management services, from architectural consultation and interior curation to private staffing.
                            </p>
                            <ul className="flex flex-col gap-4 sm:gap-6 border-l border-white/10 pl-6 text-xs sm:text-sm uppercase tracking-[0.2em] text-white/80">
                                <li className="py-1">Interior Curation</li>
                                <li className="py-1 border-t border-white/5 pt-3 sm:pt-4">Architectural Advisory</li>
                                <li className="py-1 border-t border-white/5 pt-3 sm:pt-4">Estate Management</li>
                            </ul>
                        </RevealOnScroll>
                    </div>
                </div>
            </section>
        </main >
    );
}
