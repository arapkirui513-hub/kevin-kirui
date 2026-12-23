import { home } from "@/data/home";

export function TechStack() {
  return (
    <div>
      <p className="label">Stack</p>

      <div className="mt-5 grid gap-6 md:grid-cols-3">
        {home.techGroups.map((group) => (
          <div key={group.label}>
            <h3 className="text-sm font-semibold text-ink">{group.label}</h3>

            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((name) => (
                <li
                  key={name}
                  className="rounded-full border border-line bg-card px-3 py-1 text-sm text-ink-muted"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
