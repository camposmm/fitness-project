import { workouts } from '@/app/lib/fitness-placeholder';

export default function WorkoutsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Workouts</h1>
      <ul className="space-y-2">
        {workouts.map(w => (
          <li key={w.id} className="rounded-lg border bg-white p-4">
            <div className="font-semibold">{w.type.toUpperCase()} • {w.date}</div>
            <div className="text-sm text-gray-600">{w.minutes} min • {w.calories} kcal</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
