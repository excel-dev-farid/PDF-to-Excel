"use client";

import React from "react";

export default function HomeHero() {
    return (
        <main className="h-[calc(100vh-6rem)] flex items-center justify-center px-6 md:px-12 bg-white overflow-hidden">
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

                {/* Left Content */}
                <div className="flex flex-col space-y-5 animate-in fade-in slide-in-from-left-4 duration-700">
                    <div className="space-y-3">
                        <span className="inline-block px-3 py-1 rounded-full bg-[#f59e0b]/10 text-[#f59e0b] text-[10px] font-bold tracking-widest uppercase border border-[#f59e0b]/20">
                            Future of Business Exchange
                        </span>
                        <h1 className="text-4xl md:text-5xl font-black text-[#3b82f6] leading-tight">
                            Automate <br />
                            <span className="text-[#f59e0b]">Every Workflow</span>
                        </h1>
                        <p className="text-sm md:text-base text-zinc-600 font-medium leading-relaxed max-w-md">
                            Transform static documents into dynamic digital assets. Bridge the gap between legacy formats and modern EDI systems with AI-driven intelligence.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                        <button className="px-6 py-3 bg-[#f59e0b] hover:bg-[#fb923c] text-white font-bold text-sm rounded-xl transition-all duration-300 shadow-lg shadow-orange-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer">
                            Get Started Now
                        </button>
                        <button className="px-6 py-3 bg-white border-2 border-[#3b82f6] text-[#3b82f6] hover:bg-[#3b82f6]/5 font-bold text-sm rounded-xl transition-all duration-300 cursor-pointer">
                            Watch Demo
                        </button>
                    </div>

                    <div className="flex items-center space-x-4 pt-6 border-t border-zinc-100">
                        <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className={`w-8 h-8 rounded-full border-2 border-white bg-[#3b82f6] flex items-center justify-center text-[8px] font-black text-white shadow-sm`}>
                                    U{i}
                                </div>
                            ))}
                        </div>
                        <p className="text-zinc-500 font-bold text-xs">
                            Join 5,000+ businesses automating with us.
                        </p>
                    </div>
                </div>

                {/* Right Animation */}
                <div className="relative flex justify-center items-center h-[300px] lg:h-[400px]">
                    {/* Main animated element */}
                    <div className="relative w-48 h-48 md:w-56 md:h-56 bg-[#f59e0b] rounded-[2.5rem] shadow-2xl flex items-center justify-center animate-pulse-slow">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 md:w-24 md:h-24 text-white animate-bounce-soft" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                        </svg>

                        {/* Orbiting particles */}
                        <div className="absolute top-0 left-0 w-full h-full animate-spin-slow">
                            <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-6 h-6 bg-[#fef08a] rounded-full shadow-md border-2 border-white"></div>
                            <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-5 h-5 bg-[#3b82f6] rounded-full shadow-md border-2 border-white"></div>
                        </div>

                        <div className="absolute top-0 left-0 w-full h-full animate-reverse-spin-slow" style={{ animationDuration: '6s' }}>
                            <div className="absolute left-[-15px] top-1/2 -translate-y-1/2 w-10 h-10 bg-[#3b82f6] rounded-xl flex items-center justify-center text-white shadow-xl font-bold text-[10px]">EDI</div>
                            <div className="absolute right-[-15px] top-1/2 -translate-y-1/2 w-10 h-10 bg-[#fb923c] rounded-xl flex items-center justify-center text-white shadow-xl font-bold text-[10px]">XLS</div>
                        </div>
                    </div>

                    {/* Decorative background blurs */}
                    <div className="absolute -z-10 w-[300px] h-[300px] bg-[#3b82f6] opacity-10 blur-[80px] rounded-full"></div>
                    <div className="absolute -z-10 w-[250px] h-[250px] bg-[#f59e0b] opacity-10 blur-[60px] rounded-full translate-x-20 translate-y-20"></div>
                </div>

            </div>

            <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.03); }
        }
        @keyframes bounce-soft {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes reverse-spin-slow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s infinite ease-in-out;
        }
        .animate-bounce-soft {
          animation: bounce-soft 3s infinite ease-in-out;
        }
        .animate-spin-slow {
          animation: spin-slow 10s infinite linear;
        }
        .animate-reverse-spin-slow {
          animation: reverse-spin-slow 7s infinite linear;
        }
      `}</style>
        </main>
    );
}
