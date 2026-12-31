import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="activity-page">
      <section className="mx-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-200">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-800">A little detour</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">This page is not here.</h1>
        <p className="mt-3 text-slate-700">Let’s go back to play and pick an activity together.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/" className="hero-primary">Back to play <span aria-hidden="true">→</span></Link>
          <Link href="/#activities" className="hero-secondary whitespace-nowrap">See activities</Link>
        </div>
      </section>
    </main>
  );
}
