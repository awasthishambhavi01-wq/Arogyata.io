export default function Card({ children, className = "", title, action }) {
  return (
    <div className={`rounded-lg border border-line bg-surface p-5 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between">
          {title && <h3 className="text-base font-semibold text-ink">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function StatCard({ label, value, icon: Icon, tone = "primary" }) {
  const tones = {
    primary: "bg-primary-50 text-primary-600",
    accent: "bg-accent-100 text-accent-600",
    danger: "bg-danger-100 text-danger-600",
  };
  return (
    <div className="flex items-center gap-4 rounded-lg border border-line bg-surface p-5">
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>
        {Icon && <Icon size={20} />}
      </div>
      <div>
        <p className="text-2xl font-bold text-ink leading-none">{value}</p>
        <p className="mt-1 text-sm text-ink/60">{label}</p>
      </div>
    </div>
  );
}
