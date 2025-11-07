import { goals } from '@/app/lib/fitness-placeholder';

export default function GoalsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Goals</h1>
      <ul className="space-y-2">
        {goals.map(g => {
          const pct = Math.min(100, Math.round((g.progress / g.target) * 100));
          return (
            <li key={g.id} className="rounded-lg border bg-white p-4">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{g.title}</span>
                <span>{g.progress}/{g.target}</span>
              </div>
              <div className="mt-2 h-2 w-full rounded bg-gray-200">
                <div className="h-2 rounded bg-blue-600" style={{ width: `${pct}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
