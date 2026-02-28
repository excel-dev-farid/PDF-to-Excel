"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer id="footer" className="bg-[#3b82f6] py-20 px-6 md:px-12 text-white">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center space-x-2 group shrink-0">
                            <div className="w-10 h-10 bg-[#f59e0b] rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform duration-300">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight">EDI Automation Pro</span>
                        </Link>
                        <p className="text-white/60 font-medium text-sm leading-relaxed">
                            Empowering businesses through digital transformation and AI-driven EDI solutions.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-[#fde68a] font-black text-xs uppercase tracking-[0.2em]">Product</h3>
                        <ul className="space-y-4 font-bold text-sm">
                            <li><Link href="/invoice-to-excel" className="hover:text-[#fde68a] transition-all">Invoice to Excel</Link></li>
                            <li><Link href="/excel-to-form" className="hover:text-[#fde68a] transition-all">Excel to Form</Link></li>
                            <li><Link href="#" className="hover:text-[#fde68a] transition-all opacity-40 cursor-not-allowed">API Integration</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-[#fde68a] font-black text-xs uppercase tracking-[0.2em]">Company</h3>
                        <ul className="space-y-4 font-bold text-sm">
                            <li><Link href="#about" className="hover:text-[#fde68a] transition-all">About Us</Link></li>
                            <li><Link href="#contact" className="hover:text-[#fde68a] transition-all">Contact Sales</Link></li>
                            <li><Link href="#" className="hover:text-[#fde68a] transition-all">Terms of Service</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-[#fde68a] font-black text-xs uppercase tracking-[0.2em]">Support</h3>
                        <ul className="space-y-4 font-bold text-sm">
                            <li><Link href="#" className="hover:text-[#fde68a] transition-all">Technical Help</Link></li>
                            <li><Link href="#" className="hover:text-[#fde68a] transition-all">Documentation</Link></li>
                            <li><Link href="#" className="hover:text-[#fde68a] transition-all">Status Portal</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 flex flex-col md:flex-row items-center justify-between text-white/40 text-xs font-bold uppercase tracking-widest gap-6">
                    <p>© 2026 EDI Automation Pro. All Rights Reserved.</p>
                    <div className="flex items-center space-x-10">
                        <Link href="#" className="hover:text-white transition-all">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-all">Security Audit</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
