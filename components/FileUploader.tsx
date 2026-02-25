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
        <div className="w-full max-w-xl p-8 rounded-[2rem] bg-white/70 dark:bg-zinc-900/70 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/20 dark:border-zinc-800/50">
            <div className="mb-10 text-center">
                <div className="inline-block p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14.5 2 14.5 7.5 20 7.5" /></svg>
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
                    PDF to Excel
                </h1>
                <p className="mt-2 text-zinc-500 dark:text-zinc-400">
                    Fast, secure, and professional conversion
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
                className={`group relative flex flex-col items-center justify-center p-14 border-2 border-dashed rounded-[1.5rem] transition-all duration-300 ${files.length >= 5
                    ? "border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/20 cursor-not-allowed opacity-60"
                    : "border-zinc-200 dark:border-zinc-800 hover:border-indigo-500 dark:hover:border-indigo-400 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/5 cursor-pointer"
                    }`}
            >
                <div className={`p-4 rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-700 transition-transform duration-300 ${files.length < 5 ? "group-hover:scale-110 group-hover:shadow-md" : ""}`}>
                    <svg className="text-indigo-600 dark:text-indigo-400" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></svg>
                </div>
                <div className="mt-5 text-center">
                    <p className="text-base font-semibold text-zinc-700 dark:text-zinc-200">
                        {files.length >= 5 ? "File limit reached" : "Click to upload or drag and drop"}
                    </p>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                        PDF files only (Max 5 files)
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
                <div className="mt-10 space-y-3">
                    <div className="flex justify-between items-center px-1">
                        <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                            Queue — {files.length}/5
                        </p>
                        <button
                            onClick={() => setFiles([])}
                            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                            Clear all
                        </button>
                    </div>
                    <div className="max-h-[300px] overflow-y-auto pr-2 custom-scrollbar space-y-2">
                        {files.map((file, index) => (
                            <div
                                key={`${file.name}-${index}`}
                                className="group/item flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-zinc-800/40 border border-zinc-100 dark:border-zinc-700/50 hover:shadow-md transition-all duration-200"
                            >
                                <div className="flex items-center space-x-4 overflow-hidden">
                                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-red-50 dark:bg-red-900/20 text-red-500">
                                        <span className="text-[10px] font-bold">PDF</span>
                                    </div>
                                    <div className="truncate">
                                        <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 truncate">
                                            {file.name}
                                        </p>
                                        <p className="text-[10px] font-medium text-zinc-400 uppercase">
                                            {(file.size / 1024 / 1024).toFixed(2)} MB
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={(e) => { e.stopPropagation(); removeFile(index); }}
                                    className="p-2 opacity-0 group-hover/item:opacity-100 hover:bg-zinc-100 dark:hover:bg-zinc-700/50 rounded-lg text-zinc-400 hover:text-red-500 transition-all"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" x2="6" y1="6" y2="18" /><line x1="6" x2="18" y1="6" y2="18" /></svg>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <button
                onClick={startExtraction}
                disabled={files.length === 0 || isExtracting}
                className={`mt-10 w-full py-5 rounded-2xl font-bold text-lg tracking-wide transition-all duration-500 shadow-xl active:scale-[0.98] ${files.length > 0 && !isExtracting
                    ? "bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white shadow-indigo-200/50 dark:shadow-indigo-900/20 translate-y-0 hover:-translate-y-1 cursor-pointer"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed shadow-none"
                    }`}
            >
                {isExtracting ? (
                    <div className="flex items-center justify-center space-x-2">
                        <svg className="animate-spin h-5 w-5 text-zinc-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Processing...</span>
                    </div>
                ) : (
                    "Convert to Excel"
                )}
            </button>

            <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
        }
      `}</style>
        </div>
    );
}
