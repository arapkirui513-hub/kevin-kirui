// Order is intentional: as supplied by Kevin.
const tech = [
  "Python",
  "SQL",
  "FastAPI",
  "PostgreSQL",
  "Pandas",
  "Node.js",
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Vercel",
] as const;

export function TechStack() {
  return (
    <div>
      <h3 className="h3">Tech I Work With</h3>

      <ul className="mt-6 flex flex-wrap gap-3">
        {tech.map((name) => (
          <li
            key={name}
            className="rounded-card border border-line bg-card px-4 py-2.5 text-sm font-medium text-ink shadow-[0_1px_2px_rgb(13_14_17/0.04)]"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
