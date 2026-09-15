const variants = {
  primary: "bg-primary-500 text-white hover:bg-primary-600",
  secondary: "bg-white text-ink border border-line hover:bg-canvas",
  danger: "bg-danger-500 text-white hover:bg-danger-600",
  ghost: "text-primary-600 hover:bg-primary-50",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  loading = false,
  disabled,
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {loading ? "Please wait…" : children}
    </button>
  );
}
