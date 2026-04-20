"use client";

import Image from "next/image";
import { MoveUpRight, BedDouble, Bath, Square } from "lucide-react";

interface PropertyProps {
    title: string;
    location: string;
    price: string;
    image: string;
    beds: number;
    baths: number;
    sqft: string;
}

export default function PropertyCard({ property }: { property: PropertyProps }) {
    return (
        <div className="group cursor-pointer flex flex-col w-full">
            <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden mb-6 luxury-card rounded-sm shadow-xl shadow-black/20">
                <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover transition-all duration-1000 group-hover:scale-105 group-hover:opacity-80"
                />

                {/* Dark Gradient Overlay for constant depth */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

                {/* Hover Glass Overlay */}
                <div className="absolute inset-0 bg-accent/5 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-white/20 bg-black/40 backdrop-blur-md flex items-center justify-center text-white scale-75 group-hover:scale-100 transition-transform duration-500 delay-100">
                        <MoveUpRight size={24} />
                    </div>
                </div>

                {/* Location Badge */}
                <div className="absolute top-6 left-6 z-10">
                    <span className="px-3 py-1.5 bg-black/50 backdrop-blur-md border border-white/10 text-white text-[10px] uppercase tracking-widest rounded-sm">
                        {property.location}
                    </span>
                </div>
            </div>

            {/* Content Area - Moved outside image for clarity */}
            <div className="flex flex-col gap-3 px-2">
                <div className="flex justify-between items-start gap-4">
                    <h3 className="text-2xl font-serif text-white group-hover:text-accent transition-colors duration-300 line-clamp-1">{property.title}</h3>
                    <p className="text-white font-sans font-medium whitespace-nowrap pt-1">{property.price}</p>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-2 pt-4 border-t border-white/10 text-muted text-xs uppercase tracking-widest">
                    <div className="flex items-center gap-2">
                        <BedDouble size={14} className="text-accent/60" />
                        <span>{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Bath size={14} className="text-accent/60" />
                        <span>{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Square size={14} className="text-accent/60" />
                        <span>{property.sqft}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
