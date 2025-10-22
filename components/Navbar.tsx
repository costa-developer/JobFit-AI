'use client'; 

import Link from 'next/link';
import { useState, useEffect } from 'react';

// --- QUOTES ARRAY ---
const motivationalQuotes = [
  "“The future depends on what you do today.”",
  "“Opportunities don't happen, you create them.”",
  "“Believe you can and you're halfway there.”",
  "“It always seems impossible until it's done.”",
];

const Navbar = () => {
    const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentQuoteIndex((prevIndex) => (prevIndex + 1) % motivationalQuotes.length);
        }, 5000); 
        return () => clearInterval(timer);
    }, []);

    return (
        <nav className="navbar flex items-center justify-between p-4 shadow-md bg-white">
            
            <Link href="/">
                <p className="text-2xl font-bold text-gray-800 cursor-pointer">JobFit AI</p>
            </Link>
            <div 
                key={currentQuoteIndex} 
                className="flex-grow max-w-sm text-center px-4 transition-opacity duration-1000 ease-in-out hidden sm:block" // Hidden on mobile (sm:block) to save space
            >
                <p className="text-sm font-medium text-gray-600 truncate">
                    {motivationalQuotes[currentQuoteIndex]}
                </p>
            </div>
            
            <Link href="/upload" className="bg-[#B5B4D9] hover:bg-blue-600 transition-colors p-2 rounded-xl text-white font-medium w-fit min-w-[120px] text-center">
                Upload Resume
            </Link>
        </nav>
    )
}

export default Navbar;