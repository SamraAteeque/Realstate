import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import RevealOnScroll from "@/components/common/RevealOnScroll";

const ARTICLES = [
    {
        title: "The Renaissance of Brutalist Architecture in Modern Luxury",
        category: "Architecture",
        date: "March 15, 2026",
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=2069",
        href: "#"
    },
    {
        title: "Indian Market Report: The Rise of Ultra-Prime Real Estate",
        category: "Market Insights",
        date: "March 02, 2026",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2070",
        href: "#"
    },
    {
        title: "Curating a Masterpiece: Interior Design Trends for 2026",
        category: "Lifestyle",
        date: "February 24, 2026",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2070",
        href: "#"
    }
];

export default function JournalSection() {
    return (
        <section className="py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-surface relative overflow-hidden">
            {/* Background Decorative Text Layer */}
            <div className="absolute top-[10%] left-[-5%] text-[10rem] md:text-[15rem] font-serif text-white/[0.03] whitespace-nowrap hidden md:block -z-10 pointer-events-none select-none">
                Intelligence
            </div>

            <div className="max-w-screen-2xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 md:mb-16">
                    <RevealOnScroll delay={0.1}>
                        <h2 className="text-accent text-[10px] sm:text-xs uppercase tracking-[0.4em] mb-4 flex items-center gap-4">
                            <span className="w-8 md:w-12 h-px bg-accent"></span>
                            Journal & Insights
                        </h2>
                        <h3 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white">Market Intelligence</h3>
                    </RevealOnScroll>
                    <RevealOnScroll delay={0.3}>
                        <Link
                            href="#"
                            className="flex items-center gap-2 pb-2 border-b border-accent text-[10px] sm:text-xs uppercase tracking-widest text-accent hover:text-white hover:border-white transition-colors group mt-4 md:mt-0"
                        >
                            Read All Articles
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </RevealOnScroll>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
                    {ARTICLES.map((article, index) => (
                        <RevealOnScroll key={index} delay={index * 0.2}>
                            <Link href={article.href} className="flex flex-col group cursor-pointer">
                                <div className="relative h-80 w-full mb-6 overflow-hidden">
                                    <Image
                                        src={article.image}
                                        alt={article.title}
                                        fill
                                        className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                                    />
                                </div>
                                <div className="flex items-center gap-4 mb-4">
                                    <span className="text-xs uppercase tracking-widest text-accent">{article.category}</span>
                                    <span className="w-1 h-1 rounded-full bg-white/30"></span>
                                    <span className="text-xs tracking-widest text-muted">{article.date}</span>
                                </div>
                                <h4 className="text-2xl font-serif text-white leading-snug group-hover:text-accent transition-colors duration-500">
                                    {article.title}
                                </h4>
                            </Link>
                        </RevealOnScroll>
                    ))}
                </div>
            </div>
        </section>
    );
}
