import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div className="text-center flex flex-col items-center gap-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent/60">404</p>
        <h1 className="text-3xl md:text-5xl font-normal tracking-tight uppercase text-accent">Page Not Found</h1>
        <p className="text-accent/70 max-w-md">The page you requested does not exist or has been moved.</p>
        <Link href="/" className="mt-4 px-6 py-3 rounded-full border border-warm/40 text-accent hover:bg-warm/15 hover:text-warm transition-colors uppercase tracking-wider text-xs font-bold">
          Go Home
        </Link>
      </div>
    </div>
  );
}
