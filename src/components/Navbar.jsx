import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Gallery', href: '#gallery' }, // Placeholder link for gallery section if we add ID later or just auto-scroll
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-[#f0f0f0] h-[80px] flex items-center">
            <div className="container flex justify-between items-center">
                <a href="#" className="font-bold text-xl tracking-tighter uppercase">
                    Kenji.
                </a>

                {/* Desktop */}
                <div className="hidden md:flex gap-8">
                    {links.map(link => (
                        <a key={link.name} href={link.href} className="text-sm font-bold uppercase tracking-widest hover:line-through decoration-2">
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Mobile */}
                <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div className="fixed inset-0 bg-white z-40 flex items-center justify-center">
                    <div className="flex flex-col gap-8 text-center">
                        {links.map(link => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-2xl font-bold uppercase tracking-widest"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
