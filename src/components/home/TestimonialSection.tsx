"use client";

import { useState } from "react";
import RevealOnScroll from "@/components/common/RevealOnScroll";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const TESTIMONIALS = [
    {
        quote: "Luxe Reality doesn't just find properties; they uncover masterworks. Their discretion and access to off-market architectural gems are unparalleled in the Indian market.",
        name: "Vikram Singhania",
        title: "Private Collector, Mumbai",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200",
    },
    {
        quote: "The level of curation is breathtaking. Every property presented to us was a masterpiece in its own right, exceeding our highest expectations.",
        name: "Aisha Patel",
        title: "Tech Entrepreneur, Bengaluru",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    },
    {
        quote: "An extraordinary experience from start to finish. The team's understanding of premium real estate and their dedication to client privacy is truly exceptional.",
        name: "Aryan Kapoor",
        title: "Investment Banker, Delhi",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200&h=200",
    }
];

export default function TestimonialSection() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    };

    return (
        <section className="py-32 px-6 md:px-12 bg-background relative overflow-hidden flex items-center justify-center min-h-[80vh] border-y border-white/5">
            {/* Decorative floating side images with moving animations */}
            <div className="absolute left-[5%] top-[20%] w-48 h-64 hidden lg:block opacity-30 animate-[pulse_4s_ease-in-out_infinite] hover:opacity-100 transition-opacity duration-700 hover:-translate-y-2">
                <div className="w-full h-full relative animate-[bounce_8s_infinite]">
                    <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=400" alt="Villa Detail" fill className="object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
            </div>
            <div className="absolute right-[5%] bottom-[20%] w-56 h-72 hidden lg:block opacity-30 animate-[pulse_5s_ease-in-out_infinite_1s] hover:opacity-100 transition-opacity duration-700 hover:-translate-y-2">
                <div className="w-full h-full relative animate-[bounce_10s_infinite_1s]">
                    <Image src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=400" alt="Interior Detail" fill className="object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
            </div>
            <div className="absolute right-[10%] top-[10%] w-32 h-40 hidden lg:block opacity-20 animate-[pulse_6s_ease-in-out_infinite_2s] hover:opacity-100 transition-opacity duration-700 hover:-translate-y-2">
                <div className="w-full h-full relative animate-[bounce_12s_infinite_2s]">
                    <Image src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=400" alt="Architecture Detail" fill className="object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
            </div>

            <div className="w-full max-w-screen-xl mx-auto relative z-10 pointer-events-none">
                <RevealOnScroll className="flex flex-col items-start justify-center w-full pointer-events-auto">
                    <h2 className="text-accent text-xs uppercase tracking-[0.4em] mb-12 flex items-center justify-start gap-4 w-full">
                        <span className="w-12 h-px bg-accent"></span>
                        Client Voices
                    </h2>

                    <div className="relative w-full mx-auto flex flex-col items-center justify-center text-center">
                        <span className="text-accent text-6xl md:text-8xl font-serif opacity-30 block mb-2 leading-none">"</span>

                        <div className="min-h-[200px] flex items-center justify-center w-full px-4 sm:px-8 md:px-12">
                            <p className="text-2xl md:text-4xl lg:text-5xl font-serif text-white leading-relaxed text-center w-full" key={currentIndex}>
                                {TESTIMONIALS[currentIndex].quote}
                            </p>
                        </div>

                        <div className="flex flex-col items-center gap-6 mt-12 h-[150px]">
                            <div className="w-20 h-20 rounded-full overflow-hidden border border-white/20 p-1 animate-[pulse_4s_ease-in-out_infinite]">
                                <div className="w-full h-full rounded-full overflow-hidden relative bg-white/5">
                                    <Image
                                        src={TESTIMONIALS[currentIndex].image}
                                        alt={TESTIMONIALS[currentIndex].name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <span className="text-sm font-bold tracking-widest uppercase text-white">{TESTIMONIALS[currentIndex].name}</span>
                                <span className="text-xs tracking-[0.2em] text-accent uppercase">{TESTIMONIALS[currentIndex].title}</span>
                            </div>
                        </div>

                        {/* Navigation Controls */}
                        <div className="flex items-center justify-center gap-8 mt-8">
                            <button
                                onClick={prevTestimonial}
                                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-accent hover:text-accent transition-all duration-300 z-20"
                                aria-label="Previous Testimonial"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>

                            <div className="flex gap-3">
                                {TESTIMONIALS.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentIndex(idx)}
                                        className={`h-1.5 transition-all duration-300 rounded-full ${idx === currentIndex ? 'w-8 bg-accent' : 'w-2 bg-white/20'}`}
                                        aria-label={`Go to slide ${idx + 1}`}
                                    />
                                ))}
                            </div>

                            <button
                                onClick={nextTestimonial}
                                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-accent hover:text-accent transition-all duration-300 z-20"
                                aria-label="Next Testimonial"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </RevealOnScroll>
            </div>
        </section>
    );
}
