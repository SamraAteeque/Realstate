"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxProps {
    image: string;
    title: string;
    subtitle: string;
    reverse?: boolean;
}

export default function ParallaxSection({ image, title, subtitle, reverse = false }: ParallaxProps) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.to(imageRef.current, {
                yPercent: 20,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative min-h-screen py-24 flex items-center overflow-hidden">
            <div className={`container mx-auto px-6 md:px-12 flex flex-col ${reverse ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-12 md:gap-24`}>
                {/* Image Container */}
                <div className="w-full md:w-1/2 aspect-[3/4] overflow-hidden relative">
                    <div ref={imageRef} className="absolute inset-0 -top-[10%] h-[120%] w-full">
                        <Image
                            src={image}
                            alt={title}
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Text content */}
                <div className="w-full md:w-1/2">
                    <h3 className="text-accent text-xs uppercase tracking-[0.4em] mb-4">{subtitle}</h3>
                    <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 leading-tight">
                        {title}
                    </h2>
                    <p className="text-muted text-lg max-w-lg mb-10 leading-relaxed">
                        Every architectural detail is crafted to provide an unparalleled living experience,
                        blending modern innovation with timeless elegance.
                    </p>
                    <button className="px-10 py-4 border border-white/20 hover:border-accent group transition-all duration-500">
                        <span className="text-xs uppercase tracking-widest text-white group-hover:text-accent">View Details</span>
                    </button>
                </div>
            </div>
        </section>
    );
}
