"use client";

import React from "react";

export default function About() {
    return (
        <section id="about" className="py-24 px-6 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-[#f59e0b]/20 rounded-[3rem] blur-2xl group-hover:bg-[#3b82f6]/10 transition-colors duration-500"></div>
                        <div className="relative aspect-video bg-[#3b82f6] rounded-[2.5rem] overflow-hidden shadow-2xl flex items-center justify-center p-8">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-48 h-48 text-white/20 absolute -bottom-10 -right-10 rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            <div className="text-center space-y-4 relative z-10">
                                <div className="w-20 h-20 bg-[#f59e0b] rounded-2xl mx-auto flex items-center justify-center shadow-xl">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <p className="text-white font-black text-xl tracking-wide uppercase">Enterprise Security</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="space-y-4">
                            <span className="text-[#f59e0b] font-black text-xs uppercase tracking-[0.2em]">Our Legacy</span>
                            <h2 className="text-4xl md:text-5xl font-black text-[#3b82f6] leading-tight text-center lg:text-left">
                                Pioneering <br /> <span className="text-[#f59e0b]">Document Intelligence</span>
                            </h2>
                            <p className="text-lg text-zinc-600 font-medium leading-relaxed text-center lg:text-left">
                                At EDI Automation Pro, we believe that data shouldn't be trapped in paper or PDFs. Our mission is to liberate business information through cutting-edge AI, enabling seamless exchange between companies of all sizes.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-6 pb-4">
                            <div className="p-6 bg-[#3b82f6]/5 rounded-3xl border border-[#3b82f6]/10">
                                <p className="text-3xl font-black text-[#3b82f6] mb-1">99%</p>
                                <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Accuracy</p>
                            </div>
                            <div className="p-6 bg-[#f59e0b]/5 rounded-3xl border border-[#f59e0b]/10">
                                <p className="text-3xl font-black text-[#f59e0b] mb-1">10x</p>
                                <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Faster</p>
                            </div>
                        </div>

                        <div className="flex justify-center lg:justify-start">
                            <button className="px-8 py-4 bg-[#3b82f6] text-white font-bold rounded-2xl hover:bg-[#2563eb] transition-all transform hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-blue-200">
                                Learn More About Us
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
