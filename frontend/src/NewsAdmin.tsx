import { FormEvent, useEffect, useRef, useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { call, NewsItem } from './api'

interface Props { view: 'news' | 'newslist'; editing: NewsItem | null; onEdit: (n: NewsItem) => void; onSaved: () => void }

export default function NewsAdmin({ view, editing, onEdit, onSaved }: Props) {
  const [items, setItems] = useState<NewsItem[]>([])
  const [removing, setRemoving] = useState<NewsItem | null>(null)
  const [keep, setKeep] = useState<string[]>([])
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const fail = (e: Error) => { setMsg(e.message); dispatchEvent(new Event('auth')) }
  const load = () => call<NewsItem[]>('/api/news').then(setItems).catch(fail)

  useEffect(() => { if (view === 'newslist') load() }, [view])
  useEffect(() => { setKeep(editing?.images ?? []) }, [editing])
  useEffect(() => { removing ? dialog.current?.showModal() : dialog.current?.close() }, [removing])

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const body = new FormData(form)
    keep.forEach(url => body.append('keep', url))
    setBusy(true); setMsg('')
    try {
      await call(editing ? `/api/news/${editing.id}` : '/api/news', { method: editing ? 'PUT' : 'POST', body })
      if (editing) { setMsg('Đã lưu thay đổi'); onSaved() }
      else { form.reset(); setMsg('Đã đăng tin') }
    } catch (err) { fail(err as Error) }
    setBusy(false)
  }

  async function remove() {
    if (!removing) return
    try { await call(`/api/news/${removing.id}`, { method: 'DELETE' }); setMsg('Đã xóa tin'); await load() }
    catch (err) { fail(err as Error) }
    setRemoving(null)
  }

  return (<>
    <p role="status" className="mb-2 font-semibold text-brand">{msg}</p>
    {view === 'newslist' ? <>
      <h1 className="mb-3 text-xl font-bold text-navy">Danh sách tin Luật/BĐS ({items.length})</h1>
      {items.map(n => (
        <div key={n.id} className="box mb-2 flex flex-wrap items-center gap-3">
          {n.images[0] && <img src={n.images[0]} alt="" className="h-16 w-20 rounded object-cover" />}
          <a href={`#news/${n.id}`} className="min-w-40 flex-1"><b className="block">{n.title}</b><span className="text-sm text-slate-500">{new Date(n.createdAt).toLocaleDateString('vi-VN')}</span></a>
          <button className="btn" onClick={() => { setMsg(''); onEdit(n) }}><Pencil size={16} />Sửa thông tin</button>
          <button className="btn !bg-red-600" onClick={() => setRemoving(n)}><Trash2 size={16} />Xóa</button>
        </div>))}
    </> : (
      <form key={editing?.id ?? 'new'} onSubmit={save} className="box flex min-h-[calc(100vh-150px)] flex-col gap-3">
        <h1 className="text-xl font-bold text-navy">{editing ? 'Sửa tin Luật/BĐS' : 'Đăng tin Luật/BĐS'}</h1>
        <input className="input !text-base" name="title" aria-label="Tiêu đề" placeholder="Tiêu đề tin" required defaultValue={editing?.title} />
        {keep.length > 0 && <div className="flex flex-wrap gap-2">{keep.map(url => <div key={url}><img src={url} alt="" className="h-20 w-28 rounded object-cover" />
          <button type="button" className="text-xs text-red-700" onClick={() => setKeep(keep.filter(x => x !== url))}>Bỏ ảnh</button></div>)}</div>}
        <label className="rounded-lg border-2 border-dashed p-4 text-sm font-semibold">{editing ? 'Thêm ảnh' : 'Hình ảnh'} (tổng tối đa 8 ảnh, dưới 10MB/ảnh)<input className="mt-2 block w-full" type="file" name="files" accept="image/*" multiple /></label>
        <textarea className="input min-h-72 flex-1 !text-base" name="content" aria-label="Mô tả tin" placeholder="Mô tả tin..." required defaultValue={editing?.content} />
        <button className="btn py-3" disabled={busy}>{busy ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Đăng tin'}</button>
        {editing && <button type="button" className="text-sm text-slate-600" onClick={onSaved}>Hủy</button>}
      </form>)}
    <dialog ref={dialog} onClose={() => setRemoving(null)} className="w-[min(90vw,24rem)] rounded-xl p-6 shadow-xl backdrop:bg-black/50">
      <h2 className="text-lg font-bold">Xác nhận xóa</h2>
      <p className="my-3 text-sm">Bạn có chắc muốn xóa tin “{removing?.title}”? Không thể hoàn tác.</p>
      <div className="flex justify-end gap-2"><button autoFocus className="rounded-lg border px-4 py-2 text-sm" onClick={() => setRemoving(null)}>Hủy</button>
        <button className="btn !bg-red-600" onClick={remove}>Xóa</button></div>
    </dialog>
  </>)
}
