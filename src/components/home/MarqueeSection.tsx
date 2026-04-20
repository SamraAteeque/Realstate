"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function MarqueeSection() {
    const marqueeRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = marqueeRef.current;
        if (!el) return;

        // Clone the content for infinite scroll effect without jumping
        const content = el.querySelector('.marquee-content');
        if (content) {
            const clone = content.cloneNode(true);
            el.appendChild(clone);
        }

        const totalWidth = el.scrollWidth / 2;

        gsap.to(el, {
            x: -totalWidth,
            ease: "none",
            duration: 20, // Adjust speed here
            repeat: -1,
        });

        return () => {
            gsap.killTweensOf(el);
        };
    }, []);

    const words = [
        "GLOBAL EXPERTISE",
        "•",
        "CURATED LUXURY",
        "•",
        "MASTERPIECE CURATION",
        "•",
        "UNRIVALED ACCESS",
        "•",
        "DISCRETE ADVISORY",
        "•",
    ];

    return (
        <section className="py-8 bg-accent overflow-hidden flex whitespace-nowrap border-y border-white/20">
            <div ref={marqueeRef} className="flex">
                <div className="marquee-content flex items-center gap-12 px-6">
                    {words.map((word, i) => (
                        <span key={i} className="text-2xl md:text-4xl font-serif text-black uppercase tracking-[0.2em] font-bold">
                            {word}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
