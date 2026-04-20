import { Shield, Home, Key } from "lucide-react";
import RevealOnScroll from "@/components/common/RevealOnScroll";

const SERVICES = [
    {
        icon: <Home className="w-8 h-8 text-accent" />,
        title: "Curated Acquisitions",
        description: "Access to off-market, unlisted properties across India, ensuring ultimate privacy and exclusivity for our clientele."
    },
    {
        icon: <Key className="w-8 h-8 text-accent" />,
        title: "Private Brokerage",
        description: "Discrete representation for high-net-worth individuals, managing complex transactions across India with uncompromising integrity."
    },
    {
        icon: <Shield className="w-8 h-8 text-accent" />,
        title: "Concierge Strategy",
        description: "Bespoke lifestyle management from architectural consultation to interior curation, crafting homes that transcend luxury."
    }
];

export default function ServicesSection() {
    return (
        <section className="py-32 px-6 md:px-12 bg-surface border-y border-white/5">
            <div className="max-w-screen-2xl mx-auto">
                <RevealOnScroll className="flex flex-col mb-20 text-left">
                    <h2 className="text-accent text-xs uppercase tracking-[0.4em] mb-6 flex items-center gap-4">
                        <span className="w-12 h-px bg-accent"></span>
                        Our Expertise
                    </h2>
                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white max-w-3xl">A Legacy of Excellence in Premium Indian Real Estate</h3>
                </RevealOnScroll>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mt-16">
                    {SERVICES.map((service, index) => (
                        <RevealOnScroll key={index} className="flex flex-col items-start text-left group cursor-pointer p-8 rounded-sm bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500 hover:-translate-y-2" delay={index * 0.2}>
                            <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mb-8 group-hover:border-accent group-hover:bg-accent/10 transition-all duration-700">
                                {service.icon}
                            </div>
                            <h4 className="text-2xl font-serif text-white mb-4 group-hover:text-accent transition-colors duration-500">{service.title}</h4>
                            <p className="text-muted leading-relaxed font-sans">{service.description}</p>
                        </RevealOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
}
