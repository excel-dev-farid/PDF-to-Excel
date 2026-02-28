"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
    const [isActionsOpen, setIsActionsOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#3b82f6] border-b border-white/10 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2 group shrink-0">
                    <div className="w-10 h-10 bg-[#f59e0b] rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <span className="text-xl font-bold text-white tracking-tight">EDI Automation Pro</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-10 text-white font-medium">
                    <Link href="/" className="hover:text-[#fde68a] transition-colors py-2">Home</Link>

                    {/* Actions Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={() => setIsActionsOpen(true)}
                        onMouseLeave={() => setIsActionsOpen(false)}
                    >
                        <button className="flex items-center space-x-1 hover:text-[#fde68a] transition-colors py-2 cursor-pointer focus:outline-none">
                            <span>Actions</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform duration-300 ${isActionsOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        {/* Visible Dropdown */}
                        <div className={`absolute top-full left-0 w-64 pt-2 transition-all duration-300 origin-top ${isActionsOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'}`}>
                            <div className="bg-[#3b82f6] border border-white/20 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden p-2 flex flex-col space-y-1">
                                <Link
                                    href="/invoice-to-excel"
                                    className="flex items-center space-x-3 p-3 text-white hover:text-[#fde68a] hover:bg-white/10 rounded-xl transition-all duration-200 group/item"
                                >
                                    <div className="p-1.5 rounded-lg border border-white/20 group-hover/item:border-[#fde68a]/50 transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l4.414 4.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z" />
                                        </svg>
                                    </div>
                                    <span className="font-bold text-sm tracking-wide">Invoice to Excel</span>
                                </Link>
                                <Link
                                    href="/excel-to-form"
                                    className="flex items-center space-x-3 p-3 text-white hover:text-[#fde68a] hover:bg-white/10 rounded-xl transition-all duration-200 group/item"
                                >
                                    <div className="p-1.5 rounded-lg border border-white/20 group-hover/item:border-[#fde68a]/50 transition-colors">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z" />
                                        </svg>
                                    </div>
                                    <span className="font-bold text-sm tracking-wide">Excel to Form</span>
                                </Link>
                            </div>
                        </div>
                    </div>

                    <Link href="/#about" className="hover:text-[#fde68a] transition-colors py-2">About Us</Link>
                    <Link href="/#contact" className="hover:text-[#fde68a] transition-colors py-2">Contact</Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                >
                    {isMobileMenuOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
                    )}
                </button>
            </div>

            {/* Mobile Menu Panel */}
            <div className={`md:hidden absolute top-full left-0 right-0 bg-[#3b82f6] border-t border-white/10 transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-[500px] opacity-100 py-6 px-6 shadow-2xl' : 'max-h-0 opacity-0 py-0 px-6'}`}>
                <div className="flex flex-col space-y-6 text-white font-medium">
                    <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#fde68a] text-lg">Home</Link>

                    <div className="space-y-4">
                        <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">Available Actions</p>
                        <div className="flex flex-col space-y-4 pl-2">
                            <Link href="/invoice-to-excel" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center space-x-3 text-white/90 hover:text-[#fde68a]">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l4.414 4.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z" /></svg>
                                <span>Invoice to Excel</span>
                            </Link>
                            <Link href="/excel-to-form" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center space-x-3 text-white/90 hover:text-[#fde68a]">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2z" /></svg>
                                <span>Excel to Form</span>
                            </Link>
                        </div>
                    </div>

                    <Link href="/#about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#fde68a] text-lg">About Us</Link>
                    <Link href="/#contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-[#fde68a] text-lg">Contact</Link>
                </div>
            </div>
        </nav>
    );
}
