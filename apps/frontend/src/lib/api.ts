const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function xuLyPhanHoi<T>(phan_hoi: Response): Promise<T> {
  if (!phan_hoi.ok) {
    const loi = await phan_hoi.text();
    throw new Error(loi || 'Có lỗi xảy ra khi gọi API.');
  }
  return phan_hoi.json() as Promise<T>;
}

export async function goiApi<T>(duong_dan: string, tuy_chon?: RequestInit): Promise<T> {
  const phan_hoi = await fetch(`${API_URL}${duong_dan}`, {
    ...tuy_chon,
    headers: {
      'Content-Type': 'application/json',
      ...(tuy_chon?.headers ?? {}),
    },
    cache: 'no-store',
  });
  return xuLyPhanHoi<T>(phan_hoi);
}

export const du_lieu_mau_dashboard = {
  so_ky_thi: 2,
  so_hoc_sinh: 20,
  so_giao_vien: 3,
  so_cau_hoi: 24,
  so_luot_thi: 5,
  so_hoc_sinh_da_thi: 3,
  so_hoc_sinh_chua_thi: 9,
};
