import { DISTRICTS } from './api'

const HCM = 'TP. Hồ Chí Minh'
// [tinh/thanh hien nay, ten cu da sap nhap de khach go tim]
const PROVINCES: [string, string][] = [
  ['Thanh Hóa', ''], ['Nghệ An', ''], ['Hà Tĩnh', ''], ['Quảng Trị', 'gồm Quảng Bình'], ['Huế', 'Thừa Thiên Huế'],
  ['Đà Nẵng', 'gồm Quảng Nam'], ['Quảng Ngãi', 'gồm Kon Tum'], ['Gia Lai', 'gồm Bình Định'], ['Khánh Hòa', 'gồm Ninh Thuận'],
  ['Đắk Lắk', 'gồm Phú Yên'], ['Lâm Đồng', 'gồm Đắk Nông, Bình Thuận'],
  ['Đồng Nai', 'gồm Bình Phước'], ['Tây Ninh', 'gồm Long An'], [HCM, 'gồm Bình Dương, Bà Rịa - Vũng Tàu'],
  ['Đồng Tháp', 'gồm Tiền Giang'], ['Vĩnh Long', 'gồm Bến Tre, Trà Vinh'], ['An Giang', 'gồm Kiên Giang'],
  ['Cần Thơ', 'gồm Sóc Trăng, Hậu Giang'], ['Cà Mau', 'gồm Bạc Liêu'],
]
export const AREAS = [...PROVINCES.map(p => p[0]), ...DISTRICTS]

export const findArea = (text: string) => AREAS.find(a => a.toLocaleLowerCase('vi') === text.trim().toLocaleLowerCase('vi'))

// Chon TP.HCM thi tim ca cac quan/huyen cu
export function areaQuery(text: string) {
  const area = findArea(text) ?? text.trim()
  return area === HCM ? [HCM, ...DISTRICTS] : [area]
}

export const AreaList = () => (
  <datalist id="areas">
    {PROVINCES.map(([name, note]) => <option key={name} value={name}>{note}</option>)}
    {DISTRICTS.map(d => <option key={d} value={d}>{HCM}</option>)}
  </datalist>)
