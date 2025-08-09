export default function StatCard({ title, value, subtitle, right }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm label">{title}</div>
          <div className="text-3xl font-semibold mt-1">{value}</div>
          {subtitle && <div className="text-sm text-brand-500 mt-1">{subtitle}</div>}
        </div>
        {right}
      </div>
    </div>
  );
}