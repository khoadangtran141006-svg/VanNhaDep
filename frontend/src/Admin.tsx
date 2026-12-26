import { FormEvent, useEffect, useRef, useState } from 'react'
import { PlusCircle, ListChecks, LogOut, PanelLeftClose, PanelLeftOpen, Pencil, Trash2 } from 'lucide-react'
import { call, House, NewsItem, TYPES } from './api'
import { MoneyInput, formatPrice, toTy } from './price'
import { AreaList, findArea } from './areas'
import Login from './Login'
import NewsAdmin from './NewsAdmin'
import { Newspaper, Files } from 'lucide-react'

export default function Admin() {
  const [logged, setLogged] = useState(!!sessionStorage.getItem('token'))
  const [tab, setTab] = useState<'form' | 'list' | 'news' | 'newslist'>('form')
  const [open, setOpen] = useState(() => innerWidth >= 768)
  const [houses, setHouses] = useState<House[]>([])
  const [editing, setEditing] = useState<House | null>(null)
  const [removing, setRemoving] = useState<House | null>(null)
  const [keep, setKeep] = useState<string[]>([])
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null)
  const [money, setMoney] = useState('')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const fail = (e: Error) => { setMsg(e.message); setLogged(!!sessionStorage.getItem('token')) }
  const load = () => call<House[]>('/api/houses?sort=new').then(setHouses).catch(fail)

  useEffect(() => { dispatchEvent(new Event('auth')) }, [logged])
  useEffect(() => { if (logged && tab === 'list') load() }, [logged, tab])
  useEffect(() => { removing ? dialog.current?.showModal() : dialog.current?.close() }, [removing])

  if (!logged) return <Login onDone={() => { setMsg(''); setLogged(true) }} />

  const edit = (h: House | null) => { setEditing(h); setMoney(h ? String(Math.round(h.price * 1e9)) : ''); setKeep(h?.images ?? []); setTab('form'); setMsg('') }

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const body = new FormData(form)
    keep.forEach(url => body.append('keep', url))
    const district = findArea(String(body.get('district')))
    if (!district) { setMsg('Hãy chọn khu vực có trong danh sách gợi ý'); return }
    if (Number(money) < 1e6) { setMsg('Giá bán tối thiểu là 1.000.000 đồng'); return }
    body.set('district', district)
    body.set('price', toTy(money))
    setBusy(true); setMsg('')
    try {
      await call(editing ? `/api/houses/${editing.id}` : '/api/houses', { method: editing ? 'PUT' : 'POST', body })
      if (editing) { setEditing(null); setKeep([]); setTab('list'); setMsg('Đã lưu thay đổi') }
      else { form.reset(); setMoney(''); setMsg('Đăng tin thành công') }
    } catch (err) { fail(err as Error) }
    setBusy(false)
  }

  async function remove() {
    if (!removing) return
    try {
      await call(`/api/houses/${removing.id}`, { method: 'DELETE' })
      if (editing?.id === removing.id) { setEditing(null); setKeep([]) }
      setMsg('Đã xóa tin'); load()
    } catch (err) { fail(err as Error) }
    setRemoving(null)
  }

  const field = (label: string, name: keyof House, type = 'text', required = false) =>
    <label className="text-sm font-semibold">{label}<input className="input mt-1" name={name} type={type} step="any" min="0" required={required} defaultValue={String(editing?.[name] ?? '')} /></label>
  const select = (label: string, name: 'type', list: string[]) =>
    <label className="text-sm font-semibold">{label}<select className="input mt-1" name={name} defaultValue={editing?.[name]}>{list.map(x => <option key={x}>{x}</option>)}</select></label>

  const item = (label: string, Icon: typeof LogOut, onClick: () => void, active = false) =>
    <button onClick={onClick} title={label} aria-label={label} className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-3 font-semibold hover:bg-white/10 ${active ? '!bg-brand' : ''}`}>
      <Icon size={20} className="shrink-0" />{open && label}</button>

  return (
    <div className="flex min-h-[calc(100vh-72px)]">
      <aside className={`flex shrink-0 flex-col gap-2 overflow-hidden bg-slate-900 p-2 text-white transition-all duration-300 ${open ? 'w-64' : 'w-16'}`}>
        {item(open ? 'Thu gọn' : 'Mở rộng', open ? PanelLeftClose : PanelLeftOpen, () => setOpen(!open))}
        {item('Đăng tin nhà', PlusCircle, () => edit(null), tab === 'form')}
        {item('Danh sách tin', ListChecks, () => { setTab('list'); setMsg('') }, tab === 'list')}
        {item('Đăng tin Luật/BĐS', Newspaper, () => { setEditingNews(null); setTab('news'); setMsg('') }, tab === 'news')}
        {item('Danh sách tin Luật/BĐS', Files, () => { setEditingNews(null); setTab('newslist'); setMsg('') }, tab === 'newslist')}
        {item('Đăng xuất', LogOut, () => { sessionStorage.removeItem('token'); setLogged(false) })}
      </aside>
      <main className="min-w-0 flex-1 p-3 md:p-5">
        <p role="status" className="mb-2 font-semibold text-brand">{msg}</p>
        {tab === 'news' || tab === 'newslist' ? <NewsAdmin view={tab} editing={editingNews}
          onEdit={n => { setEditingNews(n); setTab('news') }} onSaved={() => { setEditingNews(null); setTab('newslist') }} /> : tab === 'list' ? <>
          <h1 className="mb-3 text-xl font-bold text-navy">Danh sách tin ({houses.length})</h1>
          {houses.map(h => (
            <div key={h.id} className="box mb-2 flex flex-wrap items-center gap-3">
              {h.images[0] && <img src={h.images[0]} alt="" className="h-16 w-20 rounded object-cover" />}
              <a href={`#house/${h.id}`} className="min-w-40 flex-1"><b className="block">{h.title}</b><span className="text-sm text-slate-500">{formatPrice(h.price)} · {h.area} m² · {h.district}</span></a>
              <button className="btn" onClick={() => edit(h)}><Pencil size={16} />Sửa thông tin</button>
              <button className="btn !bg-red-600" onClick={() => setRemoving(h)}><Trash2 size={16} />Xóa</button>
            </div>))}
        </> : (
          <form key={editing?.id ?? 'new'} onSubmit={save} className="grid w-full items-stretch gap-4 xl:min-h-[calc(100vh-130px)] xl:grid-cols-[2fr_1fr]">
            <section className="box grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <h1 className="col-span-full text-xl font-bold text-navy">{editing ? 'Sửa thông tin nhà' : 'Đăng tin nhà mới'}</h1>
              <div className="col-span-full">{field('Tiêu đề *', 'title', 'text', true)}</div>
              <div className="col-span-full">{field('Địa chỉ đầy đủ *', 'address', 'text', true)}</div>
              <label className="text-sm font-semibold">Khu vực *<input className="input mt-1" name="district" list="areas" required placeholder="Gõ tên khu vực..." defaultValue={editing?.district} /></label><AreaList />{select('Loại nhà', 'type', TYPES)}{field('Hướng nhà', 'direction')}
              <div className="text-sm font-semibold">Giá bán (VNĐ) *<div className="mt-1"><MoneyInput required placeholder="VD: 600.000.000" value={money} onChange={setMoney} /></div></div>{field('Diện tích (m²) *', 'area', 'number', true)}
              <div className="grid grid-cols-2 gap-2">{field('Phòng ngủ *', 'bedrooms', 'number', true)}{field('Số WC *', 'bathrooms', 'number', true)}</div>
              <div className="col-span-full flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {([['hasRedBook', 'Có sổ đỏ'], ['byOwner', 'Chính chủ'], ['urgent', 'Bán gấp'], ['nearSchool', 'Gần trường học'], ['nearMarket', 'Gần chợ'], ['nearHospital', 'Gần bệnh viện'], ['nearSupermarket', 'Gần Siêu thị'], ['central', 'Vị trí Trung Tâm']] as const)
                  .map(([n, l]) => <label key={n} className="flex gap-2"><input type="checkbox" name={n} value="true" defaultChecked={editing?.[n]} />{l}</label>)}
              </div>
            </section>
            <section className="box flex flex-col gap-3">
              <label className="flex flex-1 flex-col text-sm font-semibold">Mô tả<textarea className="input mt-1 min-h-72 flex-1" name="description" defaultValue={editing?.description} /></label>
              {keep.length > 0 && <div className="grid grid-cols-3 gap-2">{keep.map(url => <div key={url}><img src={url} alt="" className="aspect-[4/3] w-full rounded object-cover" />
                <button type="button" className="text-xs text-red-700" onClick={() => setKeep(keep.filter(x => x !== url))}>Bỏ ảnh</button></div>)}</div>}
              <label className="block rounded-lg border-2 border-dashed p-4 text-sm">{editing ? 'Thêm ảnh' : 'Hình ảnh'} (tổng tối đa 8 ảnh, dưới 10MB/ảnh)<input className="mt-2 block w-full" type="file" name="files" accept="image/*" multiple /></label>
              <button className="btn w-full" disabled={busy}>{busy ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Đăng tin'}</button>
              {editing && <button type="button" className="w-full text-sm text-slate-600" onClick={() => { edit(null); setTab('list') }}>Hủy</button>}
            </section>
          </form>)}
      </main>
      <dialog ref={dialog} onClose={() => setRemoving(null)} className="w-[min(90vw,24rem)] rounded-xl p-6 shadow-xl backdrop:bg-black/50">
        <h2 className="text-lg font-bold">Xác nhận xóa</h2>
        <p className="my-3 text-sm">Bạn có chắc muốn xóa tin “{removing?.title}”? Không thể hoàn tác.</p>
        <div className="flex justify-end gap-2"><button autoFocus className="rounded-lg border px-4 py-2 text-sm" onClick={() => setRemoving(null)}>Hủy</button>
          <button className="btn !bg-red-600" onClick={remove}>Xóa</button></div>
      </dialog>
    </div>)
}
