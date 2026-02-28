"use client";

import React from "react";

export default function Contact() {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Message received! Our automation team will reach out shortly.");
    };

    return (
        <section id="contact" className="py-24 px-6 md:px-12 bg-[#fefce8]">
            <div className="max-w-4xl mx-auto text-center space-y-12">
                <div className="space-y-4">
                    <span className="text-[#3b82f6] font-black text-xs uppercase tracking-[0.2em]">Contact Us</span>
                    <h2 className="text-4xl md:text-5xl font-black text-[#f59e0b] leading-tight">
                        Connect <br /> <span className="text-[#3b82f6]">with Automation Experts</span>
                    </h2>
                    <p className="text-lg text-[#3b82f6]/60 font-medium leading-relaxed max-w-2xl mx-auto">
                        Ready to transform your business workflows? Our team is standing by to help you integrate EDI seamlessly into your current architecture.
                    </p>
                </div>

                <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-white/40 backdrop-blur-3xl">
                    <form className="space-y-6 text-left" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-zinc-500 font-bold text-xs uppercase tracking-widest pl-4">Full Name</label>
                                <input
                                    required
                                    placeholder="John Doe"
                                    className="w-full px-6 py-4 bg-[#f8fafc] border border-zinc-100 rounded-2xl focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 outline-none transition-all duration-300 font-medium text-zinc-800"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-zinc-500 font-bold text-xs uppercase tracking-widest pl-4">Email Address</label>
                                <input
                                    required
                                    type="email"
                                    placeholder="john@enterprise.com"
                                    className="w-full px-6 py-4 bg-[#f8fafc] border border-zinc-100 rounded-2xl focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 outline-none transition-all duration-300 font-medium text-zinc-800"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-zinc-500 font-bold text-xs uppercase tracking-widest pl-4">Your Message</label>
                            <textarea
                                required
                                rows={4}
                                placeholder="How can we help your business?"
                                className="w-full px-6 py-4 bg-[#f8fafc] border border-zinc-100 rounded-2xl focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 outline-none transition-all duration-300 font-medium text-zinc-800 resize-none"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-5 bg-[#f59e0b] hover:bg-[#fb923c] text-white font-black text-lg tracking-widest rounded-2xl shadow-xl shadow-orange-100 transition-all duration-300 hover:-translate-y-1 active:scale-95 cursor-pointer uppercase"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
