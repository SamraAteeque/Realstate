import Link from "next/link";

export default function Footer() {
    return (
        <footer className="py-24 border-t border-white/5 px-6 md:px-12 bg-background relative z-10 w-full">
            <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
                <div>
                    <span className="text-2xl font-serif tracking-[0.2em] text-white">LUXE</span>
                    <p className="mt-4 text-muted max-w-sm text-sm leading-relaxed">
                        The premier authority on high-end Indian real estate, delivering exceptional service and unparalleled expertise.
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-16 md:gap-24">
                    <div className="flex flex-col gap-4">
                        <span className="text-xs uppercase tracking-widest text-white">Navigation</span>
                        <Link href="/properties" className="text-muted text-sm hover:text-accent transition-colors">Properties</Link>
                        <Link href="/about" className="text-muted text-sm hover:text-accent transition-colors">About</Link>
                        <Link href="/contact" className="text-muted text-sm hover:text-accent transition-colors">Contact</Link>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="text-xs uppercase tracking-widest text-white">Offices</span>
                        <span className="text-muted text-sm cursor-default">Mumbai</span>
                        <span className="text-muted text-sm cursor-default">Delhi</span>
                        <span className="text-muted text-sm cursor-default">Bengaluru</span>
                    </div>
                    <div className="flex flex-col gap-4">
                        <span className="text-xs uppercase tracking-widest text-white">Social</span>
                        <Link href="#" className="text-muted text-sm hover:text-accent transition-colors">Instagram</Link>
                        <Link href="#" className="text-muted text-sm hover:text-accent transition-colors">LinkedIn</Link>
                    </div>
                </div>
            </div>
            <div className="max-w-screen-2xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-4 text-[10px] uppercase tracking-[0.3em] text-muted text-center sm:text-left">
                <span>&copy; 2026 LUXE REALTY. ALL RIGHTS RESERVED.</span>
                <span>PRIVACY POLICY / TERMS OF SERVICE</span>
            </div>
        </footer>
    );
}
