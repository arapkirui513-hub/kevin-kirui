type MetricCardProps = {
  label: string;
  value: string;
  description?: string;
};

export function MetricCard({
  label,
  value,
  description,
}: MetricCardProps) {
  return (
    <div className="flex h-full flex-col rounded-card border border-line bg-card p-6 shadow-[0_1px_2px_rgb(13_14_17/0.04)]">
      <p className="label">{label}</p>

      <p className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
        {value}
      </p>

      {description && (
        <p className="mt-3 text-sm text-ink-muted">
          {description}
        </p>
      )}
    </div>
  );
}
