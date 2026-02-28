"use client";

import React, { useState, useRef } from 'react';

export default function FileUploader() {
    const [files, setFiles] = useState<File[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [isExtracting, setIsExtracting] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(e.target.files || []);

        // Filter for PDFs
        const pdfFiles = selectedFiles.filter(file => file.name.toLowerCase().endsWith('.pdf'));

        // Calculate how many more files we can take (max 5)
        const remainingSlots = 5 - files.length;
        const filesToAdd = pdfFiles.slice(0, remainingSlots);

        if (pdfFiles.length > remainingSlots && remainingSlots > 0) {
            alert(`Only up to 5 files allowed. Adding ${remainingSlots} more files.`);
        } else if (remainingSlots === 0 && pdfFiles.length > 0) {
            alert("Maximum file limit reached (5 files).");
        }

        setFiles(prev => [...prev, ...filesToAdd]);

        // Reset input so the same file can be picked again if removed
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const removeFile = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const convertPdfToImage = async (file: File): Promise<string> => {
        const pdfjs = await import("pdfjs-dist");
        // Use local worker copy
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.mjs";

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
        const page = await pdf.getPage(1);

        const viewport = page.getViewport({ scale: 1.0 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) throw new Error("Could not create canvas context");

        canvas.height = viewport.height;
        canvas.width = viewport.width;

        await page.render({ canvas, viewport }).promise;

        return canvas.toDataURL("image/png");
    };

    const startExtraction = async () => {
        if (files.length === 0) return;

        setIsExtracting(true);
        console.log("Starting client-side rendering and extraction...");

        try {
            const fileData = [];

            for (const file of files) {
                console.log(`Converting ${file.name} to image...`);
                const base64 = await convertPdfToImage(file);
                fileData.push({ name: file.name, base64 });
            }

            // const response = await fetch("/api/extract/openai", {
            const response = await fetch("/api/extract/gemini", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ files: fileData }),
            });

            const data = await response.json();

            if (!response.ok) throw new Error(data.error || "Extraction failed");

            console.log("Extraction complete!", data.results);
            alert("Successfully extracted data! Check the /txt folder and console.");
        } catch (error: any) {
            console.error("Error during extraction:", error);
            alert(`Extraction failed: ${error.message}`);
        } finally {
            setIsExtracting(false);
        }
    };

    return (
        <div className="w-full max-w-xl p-10 rounded-[2.5rem] bg-[#fef08a]/10 backdrop-blur-3xl shadow-[0_30px_70px_rgba(0,0,0,0.15)] border border-[#fef08a]/30">
            <div className="mb-10 text-center">
                <div className="inline-block p-4 rounded-2xl bg-[#f59e0b]/20 text-[#f59e0b] mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14.5 2 14.5 7.5 20 7.5" /></svg>
                </div>
                <h1 className="text-4xl font-black tracking-tight text-white mb-2">
                    Invoice Extraction
                </h1>
                <p className="text-[#fef08a] font-black text-xs uppercase tracking-widest opacity-80">
                    AI-powered document automation
                </p>
            </div>

            <div
                onClick={() => files.length < 5 && fileInputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (files.length >= 5) return;
                    const droppedFiles = Array.from(e.dataTransfer.files);
                    const event = { target: { files: droppedFiles } } as any;
                    handleFileChange(event);
                }}
                className={`group relative flex flex-col items-center justify-center p-14 border-2 border-dashed rounded-[2rem] transition-all duration-300 ${files.length >= 5
                    ? "border-[#fef08a]/10 bg-[#fef08a]/5 cursor-not-allowed opacity-60"
                    : "border-[#fef08a]/30 hover:border-[#f59e0b] hover:bg-[#f59e0b]/10 cursor-pointer"
                    }`}
            >
                <div className={`p-5 rounded-full bg-[#f59e0b] shadow-lg transition-transform duration-300 ${files.length < 5 ? "group-hover:scale-110" : ""}`}>
                    <svg className="text-white" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></svg>
                </div>
                <div className="mt-6 text-center">
                    <p className="text-lg font-black text-white">
                        {files.length >= 5 ? "Limit Reached" : "Drop invoices here"}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#fef08a]/70">
                        PDF Format (Max 5 files)
                    </p>
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".pdf"
                    multiple
                    className="hidden"
                    disabled={files.length >= 5}
                />
            </div>

            {files.length > 0 && (
                <div className="mt-10 space-y-4">
                    <div className="flex justify-between items-center px-1">
                        <p className="text-xs font-black text-[#fef08a]/50 uppercase tracking-[0.2em]">
                            Queue — {files.length}/5
                        </p>
                        <button
                            onClick={() => setFiles([])}
                            className="text-xs font-black text-[#f59e0b] hover:text-[#fb923c] uppercase tracking-wider"
                        >
                            Clear Queue
                        </button>
                    </div>
                    <div className="max-h-[280px] overflow-y-auto pr-2 custom-scrollbar space-y-3">
                        {files.map((file, index) => (
                            <div
                                key={`${file.name}-${index}`}
                                className="group/item flex items-center justify-between p-5 rounded-2xl bg-[#fef08a]/10 border border-[#fef08a]/20 hover:border-[#f59e0b]/40 transition-all duration-300"
                            >
                                <div className="flex items-center space-x-5 overflow-hidden">
                                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-[#f59e0b]/20 text-[#f59e0b]">
                                        <span className="text-xs font-black">PDF</span>
                                    </div>
                                    <div className="truncate">
                                        <p className="text-sm font-black text-white truncate">
                                            {file.name}
                                        </p>
                                        <p className="text-[10px] font-black text-[#fef08a]/50 uppercase tracking-widest">
                                            {(file.size / 1024 / 1024).toFixed(2)} MB
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={(e) => { e.stopPropagation(); removeFile(index); }}
                                    className="p-3 bg-[#f59e0b]/10 hover:bg-[#f59e0b] hover:text-white rounded-xl text-[#fef08a] transition-all duration-300"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <button
                onClick={startExtraction}
                disabled={files.length === 0 || isExtracting}
                className={`mt-10 w-full py-6 rounded-2xl font-black text-xl tracking-widest uppercase transition-all duration-500 shadow-xl active:scale-[0.98] ${files.length > 0 && !isExtracting
                    ? "bg-[#f59e0b] hover:bg-[#fb923c] text-white shadow-[#f59e0b]/20 hover:-translate-y-1"
                    : "bg-[#fef08a]/10 text-[#fef08a]/30 cursor-not-allowed shadow-none"
                    }`}
            >
                {isExtracting ? (
                    <div className="flex items-center justify-center space-x-3">
                        <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Processing...</span>
                    </div>
                ) : (
                    "Initiate Extraction"
                )}
            </button>

            <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(245, 158, 11, 0.3);
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(245, 158, 11, 0.6);
        }
      `}</style>
        </div>
    );
}
