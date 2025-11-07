import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="grid gap-8 md:grid-cols-2 items-center">
      <div className="space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight">Your Fitness. Organized.</h1>
        <p className="text-slate-600">
          Log workouts, visualize progress, and hit your goals with a clean, fast site.
        </p>
        <div className="flex gap-3">
          <Link href="/workouts" className="bg-blue-600 text-white px-4 py-2 rounded-md">Workouts</Link>
          <Link href="/goals" className="px-4 py-2 rounded-md border">Goals</Link>
          <Link href="/progress" className="px-4 py-2 rounded-md border">Progress</Link>
        </div>
      </div>
      <div className="rounded-xl border bg-white p-6">
        <ul className="space-y-2 text-sm">
          <li>✓ Track workouts (run, lift, cycle, yoga, other)</li>
          <li>✓ Set weekly activity & hydration goals</li>
          <li>✓ See overview stats and trends</li>
          <li>✓ Built with App Router: /app, /app/lib, /app/ui</li>
        </ul>
      </div>
    </section>
  );
}
