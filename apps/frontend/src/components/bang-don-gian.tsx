type Cot = { tieu_de: string; khoa: string };

export function BangDonGian({ cot, du_lieu }: { cot: Cot[]; du_lieu: Record<string, string | number | null | undefined>[] }) {
  return (
    <div className="bang-du-lieu">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50">
          <tr>
            {cot.map((item) => (
              <th key={item.khoa} className="px-4 py-3 text-left font-medium text-slate-600">{item.tieu_de}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {du_lieu.length === 0 ? (
            <tr>
              <td colSpan={cot.length} className="px-4 py-10 text-center text-slate-500">Chưa có dữ liệu. Hãy thêm mới hoặc thay đổi bộ lọc.</td>
            </tr>
          ) : (
            du_lieu.map((dong, index) => (
              <tr key={index}>
                {cot.map((item) => (
                  <td key={item.khoa} className="px-4 py-3 text-slate-700">{String(dong[item.khoa] ?? '-')}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
