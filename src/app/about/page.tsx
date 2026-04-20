import Navbar from "@/components/common/Navbar";
import RevealOnScroll from "@/components/common/RevealOnScroll";
import AboutSection from "@/components/home/AboutSection";
import Image from "next/image";

export default function AboutPage() {
    return (
        <main className="relative min-h-screen bg-background text-foreground">
            <Navbar />
            <div className="h-32 w-full"></div> {/* Spacer for fixed Navbar */}

            {/* Page Header */}
            <section className="px-6 md:px-12 py-12 md:py-16 relative overflow-hidden">
                <div className="absolute top-0 right-[-10%] w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none z-0"></div>

                <div className="max-w-screen-2xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-8 md:gap-12">
                    <RevealOnScroll className="w-full md:w-2/3">
                        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 sm:mb-10 tracking-tight leading-tight md:leading-snug">
                            A Legacy of <span className="text-accent italic">Trust</span>
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-muted max-w-2xl font-sans leading-relaxed">
                            Since 2001, Luxe Realty has been the quiet force behind the world&apos;s most significant real estate transactions.
                        </p>
                    </RevealOnScroll>

                    <RevealOnScroll delay={0.2} className="w-full md:w-1/3 text-left md:text-right">
                        <div className="text-4xl font-serif text-white mb-2">$5B+</div>
                        <div className="text-xs uppercase tracking-widest text-accent">Transactions Closed</div>
                    </RevealOnScroll>
                </div>
            </section>

            {/* Reuse the core About logic from Home but in a new context */}
            <div className="-mt-16">
                <AboutSection />
            </div>

            {/* The Team / Leadership Highlight */}
            <section className="py-24 sm:py-32 md:py-48 px-6 md:px-12 bg-surface">
                <div className="max-w-screen-2xl mx-auto flex flex-col items-center">
                    <RevealOnScroll className="text-center mb-16 sm:mb-20 md:mb-32">
                        <h2 className="text-accent text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-6 sm:mb-8 flex items-center justify-center gap-4">
                            <span className="w-8 sm:w-12 h-px bg-accent"></span>
                            Leadership
                            <span className="w-8 sm:w-12 h-px bg-accent"></span>
                        </h2>
                        <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight">Our Visionaries</h3>
                    </RevealOnScroll>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-16 w-full max-w-5xl">
                        {/* Member 1 */}
                        <RevealOnScroll className="group cursor-pointer">
                            <div className="relative aspect-[3/4] w-full mb-6 overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1974"
                                    alt="CEO"
                                    fill
                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                />
                            </div>
                            <h4 className="text-2xl font-serif text-white mb-1 group-hover:text-accent transition-colors">Alexander Pierce</h4>
                            <p className="text-xs uppercase tracking-widest text-muted">Founder & CEO</p>
                        </RevealOnScroll>

                        {/* Member 2 */}
                        <RevealOnScroll delay={0.2} className="group cursor-pointer">
                            <div className="relative aspect-[3/4] w-full mb-6 overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1976"
                                    alt="Managing Director"
                                    fill
                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                />
                            </div>
                            <h4 className="text-2xl font-serif text-white mb-1 group-hover:text-accent transition-colors">Elena Rostova</h4>
                            <p className="text-xs uppercase tracking-widest text-muted">Managing Director, Europe</p>
                        </RevealOnScroll>
                    </div>
                </div>
            </section>

            {/* Global Reach / Market Presence */}
            <section className="py-32 md:py-48 relative overflow-hidden bg-background">
                {/* Background Decor */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10 pointer-events-none z-0 flex items-center justify-center">
                    <div className="w-[800px] h-[800px] rounded-full border border-accent/20 animate-pulse"></div>
                    <div className="absolute w-[1200px] h-[1200px] rounded-full border border-accent/10 animate-[pulse_6s_ease-in-out_infinite]"></div>
                </div>

                <div className="max-w-screen-2xl mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-16">
                    <RevealOnScroll className="w-full md:w-1/2">
                        <h2 className="text-accent text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-6 sm:mb-8 flex items-center gap-4">
                            <span className="w-8 sm:w-12 h-px bg-accent"></span>
                            Global Network
                        </h2>
                        <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-8 sm:mb-10 leading-tight">Presence in the World&apos;s Most Exclusive Enclaves</h3>
                        <p className="text-muted text-base sm:text-lg leading-relaxed mb-10 sm:mb-12">
                            Our network extends across 40+ countries, providing our clients with unprecedented access to the most coveted real estate markets, from the French Riviera to the peaks of Aspen.
                        </p>
                        <div className="grid grid-cols-2 gap-6 sm:gap-8 border-t border-white/10 pt-8 sm:pt-10 mt-8 sm:mt-10">
                            <div>
                                <div className="text-3xl font-serif text-white mb-1">40+</div>
                                <div className="text-xs uppercase tracking-widest text-muted">Countries</div>
                            </div>
                            <div>
                                <div className="text-3xl font-serif text-white mb-1">120+</div>
                                <div className="text-xs uppercase tracking-widest text-muted">Global Partners</div>
                            </div>
                        </div>
                    </RevealOnScroll>

                    <RevealOnScroll className="w-full md:w-1/2 relative min-h-[500px]" delay={0.2}>
                        <Image
                            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072"
                            alt="Global Network Map"
                            fill
                            className="object-cover rounded-sm grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
                        />
                        {/* Fake Map Markers */}
                        <div className="absolute top-[30%] left-[20%] w-3 h-3 bg-accent rounded-full animate-ping"></div>
                        <div className="absolute top-[40%] left-[45%] w-3 h-3 bg-accent rounded-full animate-ping" style={{ animationDelay: "0.5s" }}></div>
                        <div className="absolute top-[45%] right-[25%] w-3 h-3 bg-accent rounded-full animate-ping" style={{ animationDelay: "1s" }}></div>
                    </RevealOnScroll>
                </div>
            </section>
        </main>
    );
}
