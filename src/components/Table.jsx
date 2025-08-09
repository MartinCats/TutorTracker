export default function Table({ columns, rows }) {
  return (
    <div className="overflow-x-auto card">
      <table className="min-w-full divide-y divide-brand-200">
        <thead>
          <tr className="bg-brand-50">
            {columns.map((c) => (
              <th key={c.key} className="px-4 py-3 text-left text-xs font-medium text-brand-600 uppercase tracking-wider">
                {c.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-brand-100">
          {rows.map((row, idx) => (
            <tr key={idx} className="hover:bg-brand-50/60">
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3 text-sm text-brand-800">
                  {c.render ? c.render(row[c.key], row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}