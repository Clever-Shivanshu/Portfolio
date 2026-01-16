import Link from 'next/link';
import { Menu, X, Terminal } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'Story', href: '#about' },
        { name: 'Arsenal', href: '#skills' },
        { name: 'Work', href: '#projects' },
        { name: 'Services', href: '#services' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'top-4' : 'top-0'}`}>
            <div className="max-w-5xl mx-auto px-4">
                <div className={`
                    relative flex items-center justify-between px-6 py-4 rounded-2xl transition-all duration-300
                    ${scrolled
                        ? 'bg-black/80 backdrop-blur-md border border-white/10 shadow-[0px_8px_32px_rgba(0,0,0,0.5)]'
                        : 'bg-transparent py-6'}
                `}>

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="flex flex-col">
                            <span className={`font-black tracking-tight text-lg leading-none ${scrolled ? 'text-white' : 'text-black'}`}>
                                SHIVANSHU
                            </span>
                            <span className="font-mono text-[10px] text-[#6d28d9] font-bold">
                                // FULL STACK
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/5 backdrop-blur-sm">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`
                                    px-5 py-2 rounded-lg text-sm font-bold transition-all
                                    ${scrolled ? 'text-gray-300 hover:text-white hover:bg-white/10' : 'text-gray-600 hover:text-black hover:bg-black/5'}
                                `}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Action */}
                    <div className="hidden md:flex items-center gap-3">
                        <a
                            href="#contact"
                            className="bg-[#6d28d9] text-white px-6 py-2.5 rounded-xl font-black text-sm border-2 border-black shadow-[4px_4px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#000] transition-all"
                        >
                            Hire Me
                        </a>
                    </div>

                    {/* Mobile Toggle */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`p-2 rounded-lg transition-all ${scrolled ? 'text-white hover:bg-white/10' : 'text-black hover:bg-black/5'}`}
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="mt-2 bg-black text-white border-2 border-white/10 rounded-2xl shadow-2xl p-4 md:hidden absolute left-4 right-4 top-full">
                        <div className="flex flex-col gap-2">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="px-4 py-3 rounded-xl font-bold hover:bg-[#6d28d9] transition-all"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <hr className="border-white/10 my-2" />
                            <Link
                                href="#contact"
                                className="bg-[#facc15] text-black px-4 py-3 rounded-xl font-black text-center border-2 border-black shadow-[2px_2px_0px_#fff]"
                                onClick={() => setIsOpen(false)}
                            >
                                Hire Me
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
