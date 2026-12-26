export interface House {
  id: number; title: string; price: number; area: number; bedrooms: number; bathrooms: number
  district: string; address: string; type: string; direction: string; description: string
  hasRedBook: boolean; byOwner: boolean; urgent: boolean
  nearSchool: boolean; nearMarket: boolean; nearHospital: boolean; nearSupermarket: boolean; central: boolean; images: string[]
}
export interface NewsItem { id: number; title: string; content: string; images: string[]; createdAt: string }
export const API = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/+$/, '')
export const DISTRICTS = ['Quận 1','Quận 3','Quận 4','Quận 5','Quận 6','Quận 7','Quận 8','Quận 10','Quận 11','Quận 12','Bình Thạnh','Bình Tân','Gò Vấp','Phú Nhuận','Tân Bình','Tân Phú','TP. Thủ Đức','Bình Chánh','Cần Giờ','Củ Chi','Hóc Môn','Nhà Bè']
export const TYPES = ['Nhà mặt phố','Nhà liền kề','Biệt thự','Căn hộ','Đất nền']
export const PHONE = '0938 295 519'
export const ZALO = 'https://zalo.me/0938295519'
// TODO: thay bang link trang TikTok cua Mây Xanh, vi du https://www.tiktok.com/@ten_tai_khoan
export const TIKTOK = 'https://www.tiktok.com/@mayxanh20?_r=1&_t=ZS-9CXoWhFY8VI' + encodeURIComponent('Mây Xanh')

export async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = sessionStorage.getItem('token')
  const res = await fetch(API + path, { ...init, headers: { ...init.headers, ...(token && { Authorization: `Bearer ${token}` }) } })
  if (res.status === 401) { sessionStorage.removeItem('token'); throw new Error('Sai thông tin hoặc phiên đăng nhập đã hết') }
  if (!res.ok) throw new Error((await res.text()) || 'Có lỗi xảy ra')
  return res.status === 204 ? (undefined as T) : res.json()
}
