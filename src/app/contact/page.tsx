import Navbar from "@/components/common/Navbar";
import RevealOnScroll from "@/components/common/RevealOnScroll";
import ParallaxSection from "@/components/home/ParallaxSection";
import { ArrowRight, Plus } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="relative min-h-screen bg-background text-foreground">
            <Navbar />
            <div className="h-32 w-full"></div> {/* Spacer for fixed Navbar */}

            {/* Page Header */}
            <section className="px-6 md:px-12 py-12 md:py-16 relative overflow-hidden">
                <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none z-0"></div>
                <div className="max-w-screen-2xl mx-auto relative z-10">
                    <RevealOnScroll>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 sm:mb-10 tracking-tight leading-tight md:leading-snug">
                            Private <span className="text-accent italic">Inquiries</span>
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-muted max-w-2xl font-sans leading-relaxed">
                            For confidential discussions regarding acquisitions, listings, or bespoke advisory services, please connect with our global team.
                        </p>
                    </RevealOnScroll>
                </div>
            </section>

            {/* Parallax Interstitial */}
            <ParallaxSection
                image="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2069"
                title="Discretion & Excellence"
                subtitle="The luxe standard"
            />

            {/* Contact Layout */}
            <section className="px-6 md:px-12 py-32 md:py-48">
                <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-32">

                    {/* Form Section */}
                    <div className="w-full lg:w-1/2">
                        <RevealOnScroll delay={0.2}>
                            <h3 className="text-xl sm:text-2xl font-serif text-white mb-8 sm:mb-10">Direct Correspondence</h3>
                            <form className="flex flex-col gap-8 sm:gap-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                                    <div className="relative group">
                                        <input type="text" id="firstName" className="w-full bg-transparent border-b border-white/20 py-3 sm:py-4 text-white focus:outline-none focus:border-accent transition-colors peer placeholder-transparent" placeholder="First Name" required />
                                        <label htmlFor="firstName" className="absolute left-0 top-3 sm:top-4 text-white/50 text-xs sm:text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent peer-valid:-top-4 peer-valid:text-xs">First Name</label>
                                    </div>
                                    <div className="relative group">
                                        <input type="text" id="lastName" className="w-full bg-transparent border-b border-white/20 py-3 sm:py-4 text-white focus:outline-none focus:border-accent transition-colors peer placeholder-transparent" placeholder="Last Name" required />
                                        <label htmlFor="lastName" className="absolute left-0 top-3 sm:top-4 text-white/50 text-xs sm:text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent peer-valid:-top-4 peer-valid:text-xs">Last Name</label>
                                    </div>
                                </div>
                                <div className="relative group">
                                    <input type="email" id="email" className="w-full bg-transparent border-b border-white/20 py-3 sm:py-4 text-white focus:outline-none focus:border-accent transition-colors peer placeholder-transparent" placeholder="Email Address" required />
                                    <label htmlFor="email" className="absolute left-0 top-3 sm:top-4 text-white/50 text-xs sm:text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent peer-valid:-top-4 peer-valid:text-xs">Email Address</label>
                                </div>
                                <div className="relative group">
                                    <textarea id="message" rows={4} className="w-full bg-transparent border-b border-white/20 py-3 sm:py-4 text-white focus:outline-none focus:border-accent transition-colors peer placeholder-transparent resize-none" placeholder="Message" required></textarea>
                                    <label htmlFor="message" className="absolute left-0 top-3 sm:top-4 text-white/50 text-xs sm:text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-accent peer-valid:-top-4 peer-valid:text-xs">Your Inquiry</label>
                                </div>

                                <button type="submit" className="group flex items-center gap-4 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white hover:text-accent transition-colors w-fit mt-2 sm:mt-4">
                                    Submit Inquiry <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                                </button>
                            </form>
                        </RevealOnScroll>
                    </div>

                    {/* Offices Section */}
                    <div className="w-full lg:w-1/2">
                        <RevealOnScroll delay={0.4}>
                            <h3 className="text-2xl font-serif text-white mb-10 border-b border-white/10 pb-10">Global Offices</h3>

                            <div className="flex flex-col gap-12">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group">
                                    <div>
                                        <h4 className="text-xl font-serif text-white mb-2 group-hover:text-accent transition-colors">London</h4>
                                        <p className="text-muted text-sm leading-relaxed">1 Mayfair Place<br />London, W1J 8AJ<br />United Kingdom</p>
                                    </div>
                                    <a href="mailto:london@luxerealty.com" className="text-xs uppercase tracking-widest text-accent hover:text-white transition-colors">london@luxerealty.com</a>
                                </div>

                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group">
                                    <div>
                                        <h4 className="text-xl font-serif text-white mb-2 group-hover:text-accent transition-colors">New York</h4>
                                        <p className="text-muted text-sm leading-relaxed">432 Park Avenue<br />New York, NY 10022<br />United States</p>
                                    </div>
                                    <a href="mailto:ny@luxerealty.com" className="text-xs uppercase tracking-widest text-accent hover:text-white transition-colors">ny@luxerealty.com</a>
                                </div>

                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 group">
                                    <div>
                                        <h4 className="text-xl font-serif text-white mb-2 group-hover:text-accent transition-colors">Dubai</h4>
                                        <p className="text-muted text-sm leading-relaxed">Index Tower, DIFC<br />Dubai<br />United Arab Emirates</p>
                                    </div>
                                    <a href="mailto:dubai@luxerealty.com" className="text-xs uppercase tracking-widest text-accent hover:text-white transition-colors">dubai@luxerealty.com</a>
                                </div>
                            </div>
                        </RevealOnScroll>
                    </div>
                </div>
            </section>

            {/* Aesthetic FAQ Teaser */}
            <section className="px-6 md:px-12 pb-48 bg-background border-t border-white/5 pt-32 md:pt-48">
                <div className="max-w-screen-xl mx-auto flex flex-col items-center text-center">
                    <RevealOnScroll>
                        <h2 className="text-accent text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-6 sm:mb-8 flex items-center justify-center gap-4">
                            <span className="w-8 sm:w-12 h-px bg-accent"></span>
                            Advisory
                            <span className="w-8 sm:w-12 h-px bg-accent"></span>
                        </h2>
                        <h3 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-12 sm:mb-16 leading-tight">Frequently Inquired</h3>
                    </RevealOnScroll>

                    <div className="w-full flex flex-col gap-6 text-left">
                        {[
                            { q: "How do I access your off-market listings?", a: "Off-market properties are strictly confidential. A formal consultation is required to align our portfolio with your acquisition criteria." },
                            { q: "Do you represent international buyers?", a: "Yes, our private wealth network serves clients globally, facilitating seamless cross-border transactions and estate management." },
                            { q: "What is your minimum property valuation?", a: "Our curated collection typically begins at $10M USD, ensuring our focus remains entirely on ultra-prime global assets." }
                        ].map((faq, i) => (
                            <RevealOnScroll key={i} delay={i * 0.1} className="w-full border-b border-white/10 pb-8 group cursor-pointer">
                                <div className="flex justify-between items-center mb-6">
                                    <h4 className="text-lg md:text-xl font-serif text-white group-hover:text-accent transition-colors">{faq.q}</h4>
                                    <Plus size={20} className="text-muted group-hover:text-white group-hover:rotate-90 transition-all duration-300" />
                                </div>
                                <p className="text-muted text-sm md:text-base leading-relaxed max-w-4xl h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all overflow-hidden">
                                    {faq.a}
                                </p>
                            </RevealOnScroll>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
