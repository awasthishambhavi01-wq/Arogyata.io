const toneMap = {
  pending: "bg-accent-100 text-accent-600",
  confirmed: "bg-primary-100 text-primary-600",
  completed: "bg-primary-500/10 text-primary-600",
  cancelled: "bg-danger-100 text-danger-600",
  paid: "bg-primary-100 text-primary-600",
  unpaid: "bg-danger-100 text-danger-600",
  success: "bg-primary-100 text-primary-600",
  failed: "bg-danger-100 text-danger-600",
  default: "bg-ink/5 text-ink/60",
};

export default function Badge({ status }) {
  const tone = toneMap[status?.toLowerCase?.()] || toneMap.default;
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${tone}`}>
      {status || "—"}
    </span>
  );
}
