"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Globe, Search } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Properties", href: "/properties" },
        { name: "Services", href: "/services" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <>
            <nav
                className={cn(
                    "fixed top-0 left-0 w-full z-50 transition-all duration-700 py-4 md:py-6",
                    isScrolled ? "bg-background/90 backdrop-blur-lg py-3 md:py-4 border-b border-white/10" : "bg-transparent"
                )}
            >
                <div className="flex items-center justify-between w-full max-w-screen-2xl px-6 md:px-12 mx-auto">
                    {/* Logo */}
                    <Link href="/" className="group z-50">
                        <div className="flex flex-col items-start">
                            <span className="text-xl sm:text-2xl font-serif tracking-[0.15em] sm:tracking-[0.2em] text-white">LUXE</span>
                            <span className="text-[8px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.5em] text-accent font-sans uppercase group-hover:text-white transition-colors">Realty</span>
                        </div>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-12">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm uppercase tracking-widest text-white/70 hover:text-accent transition-colors duration-300"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-6">
                        <button className="hidden md:block text-white/70 hover:text-accent transition-colors">
                            <Globe size={20} />
                        </button>

                        {/* Mobile Toggle */}
                        <button
                            className="md:hidden text-white z-[70] relative p-1 -mr-1"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay - Placed outside nav to prevent backdrop-filter stacking context bugs */}
            <div
                className={cn(
                    "fixed inset-0 z-[60] flex flex-col items-center justify-center gap-10 transition-all duration-500 md:hidden backdrop-blur-2xl bg-black/95",
                    isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}
            >
                <button
                    className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    <X size={32} strokeWidth={1.5} />
                </button>

                <div className="flex flex-col items-center gap-8 w-full px-6">
                    {navLinks.map((link, index) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={cn(
                                "text-4xl sm:text-5xl font-serif text-white hover:text-accent transition-all duration-500 transform",
                                isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                            )}
                            style={{ transitionDelay: `${index * 100}ms` }}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Footer Links */}
                <div
                    className={cn(
                        "absolute bottom-12 flex flex-col items-center gap-4 transition-all duration-700 transform",
                        isMobileMenuOpen ? "translate-y-0 opacity-100 delay-500" : "translate-y-4 opacity-0"
                    )}
                >
                    <div className="text-xs tracking-[0.3em] uppercase text-accent mb-2">Connect</div>
                    <a href="mailto:inquiries@luxerealty.com" className="text-sm text-white/70 hover:text-white transition-colors">inquiries@luxerealty.com</a>
                    <div className="flex gap-6 mt-4">
                        <span className="text-xs uppercase tracking-widest text-white/50 hover:text-white cursor-pointer">IG</span>
                        <span className="text-xs uppercase tracking-widest text-white/50 hover:text-white cursor-pointer">IN</span>
                        <span className="text-xs uppercase tracking-widest text-white/50 hover:text-white cursor-pointer">TW</span>
                    </div>
                </div>
            </div>
        </>
    );
}
