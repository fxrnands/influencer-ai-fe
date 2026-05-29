import Link from "next/link";

export default function AiPersonaNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black px-6 text-center text-white">
      <p className="font-display text-2xl font-bold uppercase tracking-wide">Persona not found</p>
      <Link
        href="/"
        className="font-sans text-sm uppercase tracking-[0.2em] text-white/70 transition-opacity hover:opacity-100"
      >
        Back to home
      </Link>
    </main>
  );
}
