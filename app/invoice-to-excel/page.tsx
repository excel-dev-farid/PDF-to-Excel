"use client";

import FileUploader from "@/components/FileUploader";
import Navbar from "@/components/Navbar";

export default function InvoiceToExcelPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-[#3b82f6] pt-24 pb-12 px-6 flex flex-col items-center">
                <div className="max-w-4xl w-full">
                    <div className="mb-12 text-center">
                        <h1 className="text-4xl font-black text-white mb-4">Invoice to Excel Converter</h1>
                        <p className="text-[#fef08a] font-medium text-lg">
                            Upload your PDF invoices and let our AI transform them into structured Excel data.
                        </p>
                    </div>

                    <div className="bg-[#fef08a]/10 backdrop-blur-xl border border-white/20 p-8 rounded-[3rem] shadow-2xl flex justify-center">
                        <FileUploader />
                    </div>
                </div>
            </main>
        </>
    );
}
