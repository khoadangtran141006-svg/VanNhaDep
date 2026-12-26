import { FormEvent, useEffect, useState } from 'react'
import { Search, Filter, MapPin, BedDouble, Bath, Maximize, Heart, LayoutGrid, List, CircleCheck, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { call, House, TYPES, PHONE } from './api'
import { MoneyInput, formatPrice, toTy } from './price'
import { AreaList, areaQuery } from './areas'

const empty = { q: '', district: '', type: '', minPrice: '', maxPrice: '', minArea: '', maxArea: '', bedrooms: '', bathrooms: '', redBook: '', byOwner: '', school: '', market: '', hospital: '', supermarket: '', central: '' }
type Filters = typeof empty

export default function Home() {
  const [f, setF] = useState<Filters>(empty)
  const [applied, setApplied] = useState<Filters>(empty)
  const [sort, setSort] = useState('old')
  const [grid, setGrid] = useState(true)
  const [houses, setHouses] = useState<House[] | null>(null)
  const [error, setError] = useState('')
  const [side, setSide] = useState(true)
  const [page, setPage] = useState(1)
  const pages = Math.max(1, Math.ceil((houses?.length ?? 0) / 10))
  const current = Math.min(page, pages)
  const go = (n: number) => { setPage(n); document.getElementById('list')?.scrollIntoView({ behavior: 'smooth' }) }
  useEffect(() => setPage(1), [applied, sort])

  useEffect(() => {
    let live = true
    const p = new URLSearchParams({ sort })
    Object.entries(applied).forEach(([k, v]) => {
      if (!v) return
      if (k === 'district') areaQuery(v).forEach(a => p.append(k, a))
      else p.append(k, k === 'minPrice' || k === 'maxPrice' ? toTy(v) : v)
    })
    call<House[]>(`/api/houses?${p}`).then(d => { if (live) { setHouses(d); setError('') } }).catch(e => live && setError(e.message))
    return () => { live = false }
  }, [applied, sort])

  const set = (k: keyof Filters, v: string) => setF(x => ({ ...x, [k]: v }))
  const submit = (e: FormEvent) => { e.preventDefault(); setApplied(f) }
  const num = (k: keyof Filters, ph: string) => <input className="input" type="number" min="0" step="any" placeholder={ph} value={f[k]} onChange={e => set(k, e.target.value)} />
  const select = (k: keyof Filters, all: string, list: string[]) =>
    <select className="input" aria-label={all} value={f[k]} onChange={e => set(k, e.target.value)}><option value="">{all}</option>{list.map(x => <option key={x}>{x}</option>)}</select>
  const check = (k: keyof Filters, label: string) =>
    <label key={k} className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!f[k]} onChange={e => set(k, e.target.checked ? 'true' : '')} />{label}</label>
  const area = () => <input className="input" list="areas" aria-label="Khu vực" placeholder="Gõ tên khu vực..." value={f.district} onChange={e => set('district', e.target.value)} />
  const money = (k: keyof Filters, ph: string) => <MoneyInput placeholder={ph} value={f[k]} onChange={v => set(k, v)} />
  const int = (k: keyof Filters, ph: string) => <input className="input" inputMode="numeric" aria-label={ph} placeholder={ph} value={f[k]} onChange={e => set(k, e.target.value.replace(/\D/g, '').slice(0, 2))} />
  const title = 'mt-4 mb-2 text-sm font-bold'

  return (<>
    <AreaList />
    <section className="bg-sky-200 bg-cover bg-center px-4 py-14 text-center text-navy" style={{ backgroundImage: 'url(/hero.jpg)' }}>
      <h1 className="text-3xl font-extrabold md:text-5xl">Tìm kiếm ngôi nhà phù hợp với bạn</h1>
      <p className="mt-3 text-lg font-medium">Nhiều căn nhà đẹp tại TP.HCM, cập nhật liên tục</p>
      <form onSubmit={submit} className="mx-auto mt-6 grid max-w-5xl gap-2 rounded-xl bg-white p-2 shadow-lg md:grid-cols-[2fr_1.3fr_1fr_auto]">
        <input className="input border-0" placeholder="Nhập khu vực, tên đường..." value={f.q} onChange={e => set('q', e.target.value)} />
        {area()}
        {select('type', 'Loại nhà', TYPES)}
        <button className="btn px-10"><Search size={18} />Tìm kiếm</button>
      </form>
    </section>

    <div className="flex flex-col gap-4 p-4 md:flex-row">
      <div className={`shrink-0 transition-all duration-300 md:sticky md:top-4 md:self-start ${side ? 'md:w-60' : 'md:w-11'}`}>
      <button onClick={() => setSide(!side)} aria-expanded={side} aria-label={side ? 'Đóng bộ lọc' : 'Mở bộ lọc'} className="btn mb-2 w-full !px-2">{side ? <><PanelLeftClose size={18} />Đóng bộ lọc</> : <PanelLeftOpen size={18} />}</button>
      <aside className={`box md:max-h-[calc(100vh-5rem)] md:w-60 md:overflow-y-auto ${side ? '' : 'hidden'}`}><form onSubmit={submit}>
        <h2 className="flex items-center gap-2 font-bold text-navy"><Filter className="fill-brand text-brand" size={20} />Bộ lọc tìm kiếm</h2>
        <p className={title}>Khu vực</p>{area()}
        <p className={title}>Khoảng giá</p><div className="space-y-2">{money('minPrice', 'Từ (VNĐ)')}{money('maxPrice', 'Đến (VNĐ)')}</div>
        <p className={title}>Diện tích</p><div className="flex gap-2">{num('minArea', 'Từ (m²)')}{num('maxArea', 'Đến (m²)')}</div>
        <p className={title}>Số phòng ngủ</p>{int('bedrooms', 'Nhập số tối thiểu')}
        <p className={title}>Số WC</p>{int('bathrooms', 'Nhập số tối thiểu')}
        <p className={title}>Loại nhà</p>
        {TYPES.map(t => <label key={t} className="flex items-center gap-2 py-0.5 text-sm"><input type="checkbox" checked={f.type === t} onChange={() => set('type', f.type === t ? '' : t)} />{t}</label>)}
        <p className={title}>Trạng thái pháp lý</p><div className="flex gap-4">{check('redBook', 'Có sổ đỏ')}{check('byOwner', 'Chính chủ')}</div>
        <p className={title}>Tiện ích nổi bật</p>{check('school', 'Gần trường học')}{check('market', 'Gần chợ')}{check('hospital', 'Gần bệnh viện')}{check('supermarket', 'Gần Siêu thị')}{check('central', 'Vị trí Trung Tâm')}
        <button className="btn mt-4 w-full"><Search size={16} />Áp dụng bộ lọc</button>
        <button type="button" className="mt-2 w-full text-sm text-brand" onClick={() => { setF(empty); setApplied(empty) }}>Xóa bộ lọc</button>
      </form></aside>
      </div>

      <main id="list" className="min-w-0 flex-1">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <h2 className="mr-auto text-2xl font-extrabold text-navy">Nhà đang rao bán</h2>
          <select className="input !w-auto" aria-label="Sắp xếp" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="old">Sắp xếp: Theo thứ tự đăng</option><option value="new">Mới nhất</option><option value="price_asc">Giá tăng dần</option><option value="price_desc">Giá giảm dần</option></select>
          {[true, false].map(g => <button key={String(g)} aria-label={g ? 'Dạng lưới' : 'Dạng danh sách'} onClick={() => setGrid(g)} className={`rounded-lg border p-2 ${grid === g ? 'bg-brand text-white' : 'bg-white'}`}>{g ? <LayoutGrid size={20} /> : <List size={20} />}</button>)}
        </div>
        {error && <p className="box text-red-700">Không tải được dữ liệu: {error}</p>}
        {!error && !houses && <p>Đang tải...</p>}
        {houses?.length === 0 && <p className="box">Không có căn nhà phù hợp.</p>}
        <div className={`grid gap-5 ${grid ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5' : ''}`}>{houses?.slice((current - 1) * 10, current * 10).map(h => <Card key={h.id} h={h} />)}</div>
        {!!houses?.length && <nav aria-label="Phân trang" className="mt-6 flex flex-wrap justify-center gap-2">
          {Array.from({ length: pages }, (_, i) => i + 1).map(n => <button key={n} aria-current={n === current ? 'page' : undefined} onClick={() => go(n)}
            className={`rounded-lg border border-brand px-4 py-2 text-sm font-semibold ${n === current ? 'bg-brand text-white' : 'bg-white text-brand hover:bg-blue-50'}`}>Trang {n}</button>)}
        </nav>}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-blue-100 p-8 text-navy">
          <div><h3 className="text-xl font-extrabold">VanNhaDep – Đồng hành cùng bạn tìm được ngôi nhà ưng ý nhất!</h3>
            <p className="mt-2 text-sm">Thông tin minh bạch • Vị trí đắc địa • Hỗ trợ tận tâm</p></div>
          <a className="btn" href={`tel:${PHONE.replace(/ /g, '')}`}>Liên hệ ngay →</a>
        </div>
      </main>
    </div>
  </>)
}

function Card({ h }: { h: House }) {
  const [liked, setLiked] = useState(false)
  const badge = h.urgent ? ['Đang bán gấp', 'bg-orange-500'] : h.byOwner ? ['Chính chủ', 'bg-green-600'] : h.hasRedBook ? ['Có sổ đỏ', 'bg-brand'] : null
  return (
    <article className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <div className="relative">
        {h.images[0] ? <img src={h.images[0]} alt={h.title} className="aspect-[4/3] w-full object-cover" /> : <div className="aspect-[4/3] bg-slate-200" />}
        {badge && <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold text-white ${badge[1]}`}>{badge[0]}</span>}
        <button aria-label="Yêu thích" aria-pressed={liked} onClick={() => setLiked(!liked)} className="absolute right-3 top-3 rounded-full bg-black/40 p-2 text-white"><Heart size={20} className={liked ? 'fill-red-500 text-red-500' : ''} /></button>
      </div>
      <div className="space-y-2 p-3 text-xs">
        <p><b className="text-lg text-brand">{formatPrice(h.price)}</b> <span className="text-slate-500">(≈ {Math.round(h.price * 1000 / h.area)} triệu/m²)</span></p>
        <p className="flex min-h-8 gap-1 font-semibold"><MapPin size={16} className="shrink-0" /><span className="line-clamp-2">{h.address}</span></p>
        <p className="flex flex-wrap gap-x-3"><span className="flex gap-1"><BedDouble size={16} />{h.bedrooms} PN</span><span className="flex gap-1"><Bath size={16} />{h.bathrooms} WC</span><span className="flex gap-1"><Maximize size={16} />{h.area} m²</span></p>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <span>{(h.hasRedBook || h.byOwner) && <span className="flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 font-semibold text-green-700"><CircleCheck size={16} />{h.hasRedBook ? 'Có sổ đỏ' : 'Chính chủ'}</span>}</span>
          <a href={`#house/${h.id}`} className="font-bold text-brand">Xem chi tiết →</a>
        </div>
      </div>
    </article>)
}
