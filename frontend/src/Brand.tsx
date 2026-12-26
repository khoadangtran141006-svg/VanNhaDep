import { Phone } from 'lucide-react'
import { siTiktok, siZalo } from 'simple-icons'
import { PHONE, ZALO, TIKTOK } from './api'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <img src="/logo.svg" alt="" className="h-12 w-12" />
      <span><b className={`block text-2xl leading-tight ${light ? 'text-white' : 'text-navy'}`}>Vân<span className={light ? 'text-sky-300' : 'text-brand'}>NhàĐẹp</span></b>
        <span className={`text-xs ${light ? 'text-slate-300' : 'text-slate-500'}`}>Tìm nhà dễ dàng - An cư lý tưởng</span></span>
    </span>)
}

export function Footer() {
  const links = [{ label: 'Zalo: Mây Xanh', href: ZALO, path: siZalo.path, color: '#0068ff' }, { label: 'TikTok: Mây Xanh', href: TIKTOK, path: siTiktok.path, color: '#000000' }]
  const item = 'flex items-center gap-3 hover:text-sky-300'
  const circle = 'flex h-11 w-11 items-center justify-center rounded-full'
  return (
    <footer id="contact" className="mt-6 bg-slate-900 px-6 py-10 text-sm text-slate-200 md:px-10">
      <div className="grid gap-8 md:grid-cols-3">
        <Logo light />
        <p>Thông tin nhà đang bán tại TP.HCM.<br />Liên hệ Mây Xanh để được tư vấn và xem nhà.</p>
        <div className="space-y-3">
          <a className={item} href={`tel:${PHONE.replace(/ /g, '')}`}><span className={`${circle} bg-green-600`}><Phone size={20} /></span>{PHONE}</a>
          {links.map(l => <a key={l.label} className={item} href={l.href} target="_blank" rel="noreferrer">
            <span className={`${circle} ring-1 ring-white/30`} style={{ background: l.color }}><svg viewBox="0 0 24 24" className="h-6 w-6 fill-white" aria-hidden="true"><path d={l.path} /></svg></span>{l.label}</a>)}
        </div>
      </div>
      <p className="mt-8 border-t border-white/10 pt-4 text-center text-xs text-slate-400">© {new Date().getFullYear()} VanNhaDep</p>
    </footer>)
}
