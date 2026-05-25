// Demo screen — shows the design-system primitives wired up.
// Replace with feature screens in src/screens/.
import { StatusBadge } from "./components/StatusBadge";
import { aircraftFixtures } from "./fixtures/aircraft";

export default function App() {
  return (
    <main className="min-h-screen bg-surface-0 p-8">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-text-primary">
          C2 Comms — Prototype Sandbox
        </h1>
        <p className="text-text-secondary mt-1 text-sm">
          Starter screen. Each feature lives under <code>src/screens/</code>.
        </p>
      </header>

      <section className="bg-surface-1 rounded-lg p-6">
        <h2 className="text-text-primary mb-4 text-lg font-semibold uppercase tracking-wider">
          Aircraft (fixtures)
        </h2>
        <ul className="space-y-2">
          {aircraftFixtures.map((ac) => (
            <li
              key={ac.callsign}
              className="bg-surface-2 flex items-center justify-between rounded-md p-3"
            >
              <span className="text-text-primary font-mono">{ac.callsign}</span>
              <StatusBadge status={ac.status} label={ac.statusLabel} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
