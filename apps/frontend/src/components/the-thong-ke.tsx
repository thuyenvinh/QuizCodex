export function TheThongKe({ nhan, gia_tri, ghi_chu }: { nhan: string; gia_tri: string | number; ghi_chu: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{nhan}</p>
      <p className="mt-3 text-3xl font-semibold text-slate-900">{gia_tri}</p>
      <p className="mt-2 text-sm text-slate-500">{ghi_chu}</p>
    </div>
  );
}
