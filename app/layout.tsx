import './ui/global.css';
import Link from 'next/link';

export const metadata = {
  title: 'FitTrack — Fitness & Wellness',
  description: 'Track workouts, goals, and progress. Clean Next.js App Router structure.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-white/80 backdrop-blur">
          <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-xl font-extrabold">FitTrack</Link>
            <nav className="flex gap-4 text-sm">
              <Link className="hover:underline" href="/workouts">Workouts</Link>
              <Link className="hover:underline" href="/goals">Goals</Link>
              <Link className="hover:underline" href="/progress">Progress</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
