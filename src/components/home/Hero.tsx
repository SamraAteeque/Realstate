"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ChevronDown } from "lucide-react";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const subTextRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

            tl.fromTo(
                ".video-overlay",
                { opacity: 1 },
                { opacity: 0.4, duration: 2 }
            )
                .fromTo(
                    textRef.current,
                    { y: 100, opacity: 0 },
                    { y: 0, opacity: 1, duration: 1.5 },
                    "-=1"
                )
                .fromTo(
                    subTextRef.current,
                    { y: 50, opacity: 0 },
                    { y: 0, opacity: 1, duration: 1.2 },
                    "-=0.8"
                )
                .fromTo(
                    ".scroll-indicator",
                    { y: -20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 1, repeat: -1, yoyo: true },
                    "-=0.5"
                );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Video */}
            <div className="absolute inset-0 z-0">
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover scale-110"
                >
                    <source
                        src="/Home/home1.mp4"
                        type="video/mp4"
                    />
                </video>
                <div className="video-overlay absolute inset-0 bg-black/60 z-10" />
            </div>

            {/* Content */}
            <div className="relative z-20 text-center px-4 sm:px-6 md:px-12 w-full max-w-screen-2xl mx-auto flex flex-col items-center justify-center">
                <h1
                    ref={textRef}
                    className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 md:mb-8 tracking-tight drop-shadow-2xl"
                >
                    Redefining <span className="text-accent italic">Luxury</span> Living
                </h1>
                <p
                    ref={subTextRef}
                    className="text-base sm:text-lg md:text-2xl text-center text-white/90 max-w-3xl lg:max-w-4xl w-full mx-auto font-sans tracking-wide leading-relaxed drop-shadow-md"
                >
                    Discover India&apos;s most exclusive architectural masterpieces curated for the discerning few.
                </p>
            </div>

            {/* Scroll Indicator */}
            <div className="scroll-indicator absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-20 text-white flex flex-col items-center gap-2 cursor-pointer hover:text-accent transition-colors duration-300">
                <span className="text-xs uppercase tracking-[0.3em]">Explore</span>
                <ChevronDown size={20} className="text-accent" />
            </div>
        </section>
    );
}
