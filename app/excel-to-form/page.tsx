"use client";

import Navbar from "@/components/Navbar";

export default function ExcelToFormPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-[#3b82f6] pt-24 flex flex-col items-center justify-center p-12">
                <div className="max-w-4xl w-full text-center">
                    <div className="w-24 h-24 bg-[#f59e0b] rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-xl">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
                        </svg>
                    </div>
                    <h1 className="text-5xl font-black text-white mb-6 animate-pulse">Excel to Form</h1>
                    <p className="text-[#fef08a] font-black text-2xl tracking-widest uppercase">
                        Under Development
                    </p>
                    <div className="mt-8 p-1 w-full bg-[#fef08a]/20 rounded-full overflow-hidden">
                        <div className="h-4 bg-[#f59e0b] rounded-full animate-progress-glow" style={{ width: '45%' }}></div>
                    </div>
                </div>

                <style jsx>{`
                    @keyframes progress-glow {
                        0% { opacity: 0.8; box-shadow: 0 0 5px #f59e0b; }
                        50% { opacity: 1; box-shadow: 0 0 20px #f59e0b; }
                        100% { opacity: 0.8; box-shadow: 0 0 5px #f59e0b; }
                    }
                    .animate-progress-glow {
                        animation: progress-glow 2s infinite ease-in-out;
                    }
                `}</style>
            </main>
        </>
    );
}
