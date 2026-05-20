export default function AdminPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-16">
        <div className="max-w-2xl space-y-6">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Admin Dashboard</p>
          <h1 className="text-5xl font-semibold tracking-tight">Traveling Sri Lanka control center</h1>
          <p className="max-w-xl text-base leading-7 text-zinc-300">
            This Next.js admin app is scaffolded for future operations, bookings, content, and
            analytics workflows.
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm">
              Ready for shared packages
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm">
              Port 3001
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}