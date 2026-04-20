"use client";

import { useState } from "react";
import Navbar from "@/components/common/Navbar";
import PropertyCard from "@/components/home/PropertyCard";
import RevealOnScroll from "@/components/common/RevealOnScroll";
import ParallaxSection from "@/components/home/ParallaxSection";

const ALL_PROPERTIES = [
    {
        title: "The Obsidian Villa",
        location: "Zurich, Switzerland",
        price: "$12,500,000",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2070",
        beds: 6,
        baths: 7,
        sqft: "12,000 sqft",
        category: "Villas",
    },
    {
        title: "Azure Horizon",
        location: "Mykonos, Greece",
        price: "$8,900,000",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2075",
        beds: 5,
        baths: 5,
        sqft: "8,500 sqft",
        category: "Villas",
    },
    {
        title: "Ethereal Heights",
        location: "Aspen, USA",
        price: "$15,200,000",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=1984",
        beds: 7,
        baths: 8,
        sqft: "15,000 sqft",
        category: "Estates",
    },
    {
        title: "Villa Solstice",
        location: "Amalfi Coast, Italy",
        price: "$22,000,000",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=2071",
        beds: 8,
        baths: 10,
        sqft: "18,500 sqft",
        category: "Villas",
    },
    {
        title: "The Glass Pavilion",
        location: "Malibu, USA",
        price: "$35,500,000",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2070",
        beds: 5,
        baths: 6,
        sqft: "10,200 sqft",
        category: "Penthouses",
    },
    {
        title: "Chateau Lumiere",
        location: "Provence, France",
        price: "$18,750,000",
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=2070",
        beds: 12,
        baths: 14,
        sqft: "25,000 sqft",
        category: "Estates",
    },
];

const CATEGORIES = ["All Categories", "Villas", "Penthouses", "Estates"];

export default function PropertiesPage() {
    const [activeCategory, setActiveCategory] = useState("All Categories");

    const filteredProperties = activeCategory === "All Categories"
        ? ALL_PROPERTIES
        : ALL_PROPERTIES.filter(p => p.category === activeCategory);

    return (
        <main className="relative min-h-screen bg-background text-foreground">
            <Navbar />
            <div className="h-32 w-full"></div> {/* Spacer for fixed Navbar */}

            {/* Page Header */}
            <section className="px-6 md:px-12 py-12 md:py-16 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none z-0"></div>
                <div className="max-w-screen-2xl mx-auto relative z-10">
                    <RevealOnScroll>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-10 tracking-tight leading-tight md:leading-snug">
                            Curated <span className="text-accent italic">Estates</span>
                        </h1>
                        <p className="text-lg md:text-xl text-muted max-w-2xl font-sans leading-relaxed">
                            A highly selective portfolio of the world&apos;s most exceptional properties. Discretely acquired, seamlessly presented.
                        </p>
                    </RevealOnScroll>
                </div>
            </section>

            {/* Filters & Grid */}
            <section className="px-4 sm:px-6 md:px-12 pb-48">
                <div className="max-w-screen-2xl mx-auto">
                    {/* Header line + Category Filter */}
                    <RevealOnScroll delay={0.2} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-20 border-b border-white/10 pb-8">
                        <div className="text-xs uppercase tracking-[0.3em] text-white">Showing {filteredProperties.length} Properties</div>
                        <div className="flex flex-wrap gap-6 sm:gap-8 text-xs text-muted uppercase tracking-widest">
                            {CATEGORIES.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`transition-colors duration-300 ${activeCategory === category
                                            ? "text-accent"
                                            : "hover:text-white"
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </RevealOnScroll>

                    {/* Properties Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 min-h-[400px]">
                        {filteredProperties.length > 0 ? (
                            filteredProperties.map((property, index) => (
                                <RevealOnScroll key={`${property.title}-${index}`} delay={index * 0.1}>
                                    <PropertyCard property={property} />
                                </RevealOnScroll>
                            ))
                        ) : (
                            <div className="col-span-1 md:col-span-2 lg:col-span-3 flex items-center justify-center h-full">
                                <p className="text-muted text-lg font-serif italic text-center">
                                    No properties currently available in this category.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Parallax Interstitial */}
            <div className="pb-32 md:pb-48">
                <ParallaxSection
                    image="https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&q=80&w=2070"
                    title="The Pinnacle of Exclusivity"
                    subtitle="Unlisted Portfolio"
                />
            </div>

            {/* Off-Market Teaser */}
            <section className="py-32 md:py-48 px-6 md:px-12 bg-surface">
                <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center gap-24 justify-between">
                    <RevealOnScroll className="w-full md:w-1/2">
                        <h2 className="text-3xl md:text-5xl font-serif text-white mb-10 leading-tight">Seeking The Unobtainable?</h2>
                        <p className="text-muted text-lg mb-12 max-w-lg leading-relaxed">
                            Over 40% of our most significant transactions occur off-market. Connect with our advisory team to access our private registry of unlisted properties.
                        </p>
                        <button className="group relative px-8 py-4 border border-white/20 hover:border-accent overflow-hidden transition-all duration-500">
                            <div className="absolute inset-0 bg-accent translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></div>
                            <span className="relative z-10 text-xs uppercase tracking-[0.2em] text-white group-hover:text-black transition-colors duration-500 font-bold">Inquire Privately</span>
                        </button>
                    </RevealOnScroll>

                    <RevealOnScroll className="w-full md:w-1/2 relative bg-background border border-white/5 p-6 sm:p-8 lg:p-12 hover:-translate-y-2 transition-transform duration-500" delay={0.2}>
                        <div className="flex flex-col gap-6 sm:gap-8">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/10 pb-4 sm:pb-6 gap-2 sm:gap-0">
                                <span className="text-white font-serif text-lg sm:text-xl">Private Estates</span>
                                <span className="text-accent text-xs sm:text-sm tracking-widest uppercase">12 Available</span>
                            </div>
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/10 pb-4 sm:pb-6 gap-2 sm:gap-0">
                                <span className="text-white font-serif text-lg sm:text-xl">Penthouse Collections</span>
                                <span className="text-accent text-xs sm:text-sm tracking-widest uppercase">5 Available</span>
                            </div>
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-2 gap-2 sm:gap-0">
                                <span className="text-white font-serif text-lg sm:text-xl">Equestrian Properties</span>
                                <span className="text-accent text-xs sm:text-sm tracking-widest uppercase">3 Available</span>
                            </div>
                        </div>
                    </RevealOnScroll>
                </div>
            </section>
        </main>
    );
}
