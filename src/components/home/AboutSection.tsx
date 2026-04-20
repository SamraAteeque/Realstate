import Image from "next/image";
import RevealOnScroll from "@/components/common/RevealOnScroll";

export default function AboutSection() {
    return (
        <section className="py-32 px-6 md:px-12 bg-background border-b border-white/5 relative overflow-hidden">
            <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center relative z-10">
                {/* Background Decorative Text Layer */}
                <div className="absolute top-[-10%] left-[-2%] text-[10rem] md:text-[15rem] lg:text-[20rem] font-serif text-white/[0.03] whitespace-nowrap hidden lg:block -z-10 pointer-events-none select-none tracking-widest leading-none">
                    Heritage
                </div>

                {/* Text Content */}
                <RevealOnScroll className="w-full lg:w-1/2 flex flex-col items-start text-left z-10" delay={0.2}>
                    <h2 className="text-accent text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-6 sm:mb-8 flex items-center gap-4">
                        <span className="w-8 sm:w-12 h-px bg-accent"></span>
                        About Luxe Realty
                    </h2>
                    <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-serif text-white leading-[1.15] sm:leading-[1.1] mb-6 sm:mb-8">
                        Curating India&apos;s Most <span className="text-accent italic">Extraordinary</span> Masterpieces
                    </h3>
                    <p className="text-muted text-base sm:text-lg md:text-xl leading-relaxed mb-8 sm:mb-12 max-w-2xl font-sans">
                        We transcend traditional real estate brokerages by operating as discrete advisors to India&apos;s most discerning clientele. Our portfolio represents not just homes, but rare architectural achievements crafted for those who demand absolute perfection.
                    </p>
                    <button className="group relative px-6 sm:px-8 py-3 sm:py-4 border border-white/20 hover:border-accent overflow-hidden transition-all duration-500">
                        <div className="absolute inset-0 bg-accent translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></div>
                        <span className="relative z-10 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white group-hover:text-black transition-colors duration-500 font-bold hidden sm:inline">Discover Our Legacy</span>
                        <span className="relative z-10 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white group-hover:text-black transition-colors duration-500 font-bold sm:hidden">Discover Legacy</span>
                    </button>
                </RevealOnScroll>

                {/* Visual Element */}
                <RevealOnScroll className="w-full lg:w-1/2 relative h-[400px] sm:h-[500px] lg:h-[800px] grayscale hover:grayscale-0 transition-all duration-1000 mt-8 lg:mt-0" delay={0.4} yOffset={50}>
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
                    <Image
                        src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2070"
                        alt="Luxurious architectural interior"
                        fill
                        className="object-cover"
                    />
                    {/* Decorative floating box */}
                    <div className="absolute -bottom-12 -left-12 w-64 h-64 border border-accent/30 z-0 hidden lg:block animate-[pulse_4s_ease-in-out_infinite]"></div>
                    <div className="absolute -bottom-6 sm:-bottom-12 sm:-left-8 lg:-left-16 bg-surface p-6 sm:p-8 z-20 border border-white/10 shadow-2xl">
                        <span className="block text-3xl sm:text-4xl font-serif text-white mb-1 sm:mb-2">25+</span>
                        <span className="text-[10px] sm:text-xs uppercase tracking-widest text-accent">Years of Excellence</span>
                    </div>
                </RevealOnScroll>
            </div>
        </section>
    );
}
