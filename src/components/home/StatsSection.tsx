import RevealOnScroll from "@/components/common/RevealOnScroll";

const STATS = [
    { value: "₹40K Cr+", label: "Indian Sales Volume" },
    { value: "30+", label: "Domestic Markets" },
    { value: "98%", label: "Client Retention Rate" },
    { value: "25", label: "Years of Excellence" }
];

export default function StatsSection() {
    return (
        <section className="py-24 px-6 md:px-12 bg-background border-b border-white/5">
            <div className="max-w-screen-2xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-16 gap-x-8 md:divide-x divide-white/10 text-left">
                    {STATS.map((stat, index) => (
                        <RevealOnScroll key={index} className={`flex flex-col items-start ${index !== 0 ? 'md:pl-8 lg:pl-12' : ''}`} delay={index * 0.15}>
                            <span className="text-5xl lg:text-7xl font-serif text-white mb-4 block">{stat.value}</span>
                            <span className="text-xs uppercase tracking-[0.2em] text-muted">{stat.label}</span>
                        </RevealOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
}
