// Gia luu trong database theo don vi ty dong; nguoi dung nhap va xem theo VND
export const toTy = (vnd: string) => String(Number(vnd) / 1e9)

export function formatPrice(ty: number) {
  const vnd = Math.round(ty * 1e9)
  const b = Math.floor(vnd / 1e9)
  const m = (vnd - b * 1e9) / 1e6
  return [b && `${b.toLocaleString('vi-VN')} tỷ`, m && `${m.toLocaleString('vi-VN')} triệu`].filter(Boolean).join(' ') || '0'
}

export function MoneyInput({ value, onChange, placeholder, required }: { value: string; onChange: (v: string) => void; placeholder: string; required?: boolean }) {
  return (
    <span className="block">
      <input className="input" inputMode="numeric" placeholder={placeholder} aria-label={placeholder} required={required}
        value={value && Number(value).toLocaleString('vi-VN')} onChange={e => onChange(e.target.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 13))} />
      {value && <span className="mt-1 block text-xs font-semibold text-brand">= {formatPrice(Number(value) / 1e9)}</span>}
    </span>)
}
