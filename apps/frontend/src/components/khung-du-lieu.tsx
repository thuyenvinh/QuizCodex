export function KhungDuLieu({ tieu_de, children, hanh_dong }: { tieu_de: string; children: React.ReactNode; hanh_dong?: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-slate-900">{tieu_de}</h3>
        {hanh_dong}
      </div>
      {children}
    </section>
  );
}
