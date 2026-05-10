interface Props {
  label: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon: string;
  iconBg: string;
  iconColor: string;
}

export default function StatCard({ label, value, trend, trendUp, icon, iconBg, iconColor }: Props) {
  return (
    <div className="bg-white rounded-xl border border-[var(--border)] p-4">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center text-sm mb-3"
        style={{ background: iconBg, color: iconColor }}
      >
        {icon}
      </div>
      <div className="text-2xl font-bold text-[var(--text-primary)] tracking-tight">{value}</div>
      <div className="text-[11px] text-[var(--text-muted)] font-medium uppercase tracking-wide mt-1">{label}</div>
      {trend && (
        <div className={`text-[11px] font-medium mt-1.5 ${trendUp ? "text-emerald-500" : "text-[var(--text-muted)]"}`}>
          {trend}
        </div>
      )}
    </div>
  );
}
