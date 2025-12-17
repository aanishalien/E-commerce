"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react"
import { ArrowRightCircle } from "lucide-react"

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 bg-transparent  border-b border-white/20">
            
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 h-16 ">
                <div className=" flex items-center ">
                    {/* Vertical divider */}
                    <div className="absolute top-0 h-screen w-px bg-white/20" />
                    {/* Logo */}
                    <Link href="/" className="flex items-center ml-6">
                        <Image
                            src="/images/Group 19027.png"
                            alt="Synergic Logo"
                            width={120}
                            height={40}
                            priority

                        />
                    </Link>
                    
                    
                </div>

                

                <div className="absolute top-0 right-0 h-screen flex">
                    {/* Buttons column */}
                    <div className="flex h-16">
                        {/* Get in touch */}
                        <button className="bg-white/20 backdrop-blur-md flex items-center justify-center px-6 h-full hover:bg-white/30 transition text-white">
                            Get in touch
                            <ArrowRightCircle color="#FB3B22" size={20} className="ml-2" />
                        </button>
                        {/* Vertical divider */}
                        <div className="relative top-0 h-screen w-px bg-white/20"/>

                        {/* Hamburger */}
                        <button className="bg-[#FB3B22] flex items-center justify-center px-6 h-full hover:bg-[#e0341d] transition">
                            <Menu className="text-white" size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
