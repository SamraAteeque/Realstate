import { ArrowRight } from "lucide-react";

export default function NewsletterSection() {
    return (
        <section className="py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-background border-t border-white/5 relative overflow-hidden">
            {/* Background Decorative Text Layer */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12rem] md:text-[20rem] font-serif text-white/[0.02] whitespace-nowrap hidden lg:block z-0 pointer-events-none select-none">
                Exclusive
            </div>

            {/* Background Accent Gradient */}
            <div className="absolute top-0 right-0 w-[500px] md:w-[800px] h-[500px] md:h-[800px] bg-accent/5 rounded-full blur-[80px] md:blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none z-0"></div>

            <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 lg:gap-16 relative z-10">
                <div className="w-full lg:w-1/2 text-left z-10">
                    <h2 className="text-accent text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-4 flex items-center gap-4">
                        <span className="w-8 sm:w-12 h-px bg-accent"></span>
                        Exclusive Indian Registry
                    </h2>
                    <h3 className="text-4xl sm:text-5xl lg:text-7xl font-serif text-white leading-[1.1] mb-6">
                        Access <span className="italic">Exclusive</span> Indian Estates
                    </h3>
                    <p className="text-muted text-base sm:text-lg leading-relaxed max-w-xl">
                        Join our private registry to receive discrete access to unlisted properties, comprehensive Indian market reports, and highly curated lifestyle editorials.
                    </p>
                </div>

                <div className="w-full lg:w-1/2 z-10 flex justify-start lg:justify-end">
                    <form className="w-full max-w-md relative group">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="w-full bg-transparent border-b border-white/20 text-white text-base sm:text-lg py-3 sm:py-4 pr-12 focus:outline-none focus:border-accent transition-colors placeholder:text-white/30"
                            required
                        />
                        <button
                            type="submit"
                            className="absolute right-0 top-1/2 -translate-y-1/2 text-white/50 hover:text-accent transition-colors"
                        >
                            <ArrowRight size={20} className="sm:w-6 sm:h-6" />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
