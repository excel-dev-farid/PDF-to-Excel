import FileUploader from "@/components/FileUploader";

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-6 bg-[#f8fafc] dark:bg-[#020617] overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="w-full flex justify-center items-center">
        <FileUploader />
      </div>

      <footer className="mt-12 text-zinc-400 text-sm">
        <p>© 2026 PDF Extraction Pro. Secure & Private.</p>
      </footer>
    </main>
  );
}
