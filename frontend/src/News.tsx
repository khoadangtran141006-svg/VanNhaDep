import { useEffect, useState } from 'react'
import { call, NewsItem } from './api'

const date = (s: string) => new Date(s).toLocaleDateString('vi-VN')

export default function News({ id }: { id?: string }) {
  const [items, setItems] = useState<NewsItem[]>()
  const [error, setError] = useState('')
  useEffect(() => { call<NewsItem[]>('/api/news').then(setItems).catch(e => setError(e.message)) }, [])
  const wrap = 'mx-auto min-h-[60vh] p-4'
  if (error) return <main className={wrap}><p className="box text-red-700">Không tải được tin: {error}</p></main>
  if (!items) return <main className={wrap}>Đang tải...</main>

  if (id) {
    const n = items.find(x => String(x.id) === id)
    return (
      <main className={`${wrap} max-w-4xl`}>
        <a href="#news" className="text-sm font-semibold text-brand">← Quay lại Thị trường BĐS</a>
        {!n ? <p className="box mt-3">Tin không tồn tại hoặc đã bị xóa.</p> : (
          <article className="box mt-3 space-y-4 md:p-8">
            <h1 className="text-2xl font-extrabold text-navy">{n.title}</h1>
            <p className="text-xs text-slate-500">{date(n.createdAt)}</p>
            {n.images.map(src => <img key={src} src={src} alt="" className="max-h-[520px] w-full rounded-lg object-contain" />)}
            <p className="whitespace-pre-line break-words leading-7">{n.content}</p>
          </article>)}
      </main>)
  }
  return (
    <main className={`${wrap} max-w-7xl`}>
      <h1 className="mb-4 text-2xl font-extrabold text-navy">Thị trường BĐS</h1>
      {items.length === 0 && <p className="box">Chưa có tin nào.</p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(n => (
          <a key={n.id} href={`#news/${n.id}`} className="flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            {n.images[0] ? <img src={n.images[0]} alt="" className="aspect-video w-full object-cover" /> : <div className="flex aspect-video items-center justify-center bg-blue-100 font-bold text-brand">VanNhaDep</div>}
            <div className="flex flex-1 flex-col gap-2 p-4">
              <h2 className="line-clamp-2 font-bold text-navy">{n.title}</h2>
              <p className="line-clamp-3 text-sm text-slate-600">{n.content}</p>
              <p className="mt-auto flex justify-between pt-2 text-xs text-slate-500"><span>{date(n.createdAt)}</span><b className="text-brand">Xem chi tiết →</b></p>
            </div>
          </a>))}
      </div>
    </main>)
}
