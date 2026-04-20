"use client";

import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealOnScrollProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    yOffset?: number;
    duration?: number;
}

export default function RevealOnScroll({
    children,
    className = "",
    delay = 0,
    yOffset = 50,
    duration = 1,
}: RevealOnScrollProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        gsap.fromTo(
            el,
            {
                y: yOffset,
                opacity: 0,
            },
            {
                y: 0,
                opacity: 1,
                duration: duration,
                delay: delay,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%", // Triggers when the top of the element hits 85% of the viewport height
                    toggleActions: "play none none reverse", // plays animation when scrolling down, reverses when scrolling back up
                },
            }
        );

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, [delay, yOffset, duration]);

    return (
        <div ref={ref} className={`text-reveal ${className}`}>
            {children}
        </div>
    );
}
