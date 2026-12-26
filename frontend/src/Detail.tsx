import { useEffect, useState } from 'react'
import { formatPrice } from './price'
import { call, House, PHONE, ZALO } from './api'

export default function Detail({ id }: { id: string }) {
  const [h, setH] = useState<House>()
  const [img, setImg] = useState(0)
  const [error, setError] = useState('')
  useEffect(() => { call<House>(`/api/houses/${id}`).then(setH).catch(e => setError(e.message)) }, [id])
  const [paused, setPaused] = useState(false)
  const count = h?.images.length ?? 0
  useEffect(() => {
    if (paused || count < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setImg(i => (i + 1) % count), 3500)
    return () => clearInterval(t)
  }, [paused, count])
  if (!h) return <p className="p-8">{error ? 'Không tìm thấy căn nhà' : 'Đang tải...'}</p>
  const near = [h.nearSchool && 'trường học', h.nearMarket && 'chợ', h.nearHospital && 'bệnh viện', h.nearSupermarket && 'siêu thị'].filter(Boolean).join(', ')
  return (
    <div className="flex flex-col p-3 lg:h-[calc(100dvh-72px)] lg:min-h-[560px]">
      <p className="mb-2 text-sm"><a href="#" className="text-brand">Trang chủ</a> › Chi tiết căn nhà</p>
      <div className="box grid min-h-0 flex-1 gap-4 lg:grid-cols-[1.3fr_1fr_240px] lg:grid-rows-[minmax(0,1fr)]">
        <div className="flex min-h-0 flex-col gap-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="relative aspect-[4/3] min-h-0 overflow-hidden rounded-lg bg-slate-900 lg:aspect-auto lg:flex-1">
            {h.images.map((s, i) => <img key={s} src={s} alt={i === img ? h.title : ''} className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${i === img ? 'opacity-100' : 'opacity-0'}`} />)}
            {count > 1 && <>
              {[-1, 1].map(step => <button key={step} aria-label={step < 0 ? 'Ảnh trước' : 'Ảnh sau'} onClick={() => setImg((img + step + count) % count)} className={`absolute top-1/2 h-11 w-11 -translate-y-1/2 rounded-full bg-black/50 text-2xl text-white ${step < 0 ? 'left-2' : 'right-2'}`}>{step < 0 ? '‹' : '›'}</button>)}
              <span className="absolute bottom-2 right-2 rounded bg-black/60 px-2 py-1 text-xs text-white">{img + 1} / {count}</span></>}
          </div>
          {count > 1 && <div className="flex shrink-0 gap-2 overflow-x-auto p-1">{h.images.map((s, i) => <button key={s} onClick={() => setImg(i)} aria-label={`Ảnh ${i + 1}`} className="shrink-0"><img src={s} alt="" className={`h-14 w-20 rounded object-cover ${i === img ? 'ring-2 ring-brand' : ''}`} /></button>)}</div>}
        </div>
        <div className="flex min-h-0 flex-col gap-2 lg:overflow-y-auto">
          <h1 className="text-2xl font-extrabold text-navy">{h.title}</h1>
          <p className="text-3xl font-extrabold text-brand">{formatPrice(h.price)}</p>
          <p>{h.address}</p>
          <p className="border-b pb-2">{h.bedrooms} Phòng ngủ · {h.bathrooms} Nhà vệ sinh · {h.area} m²</p>
          <h2 className="font-bold">Mô tả chi tiết</h2>
          <p className="whitespace-pre-line text-sm leading-6">{h.description}</p>
          {h.central && <p className="text-sm font-semibold">Vị trí Trung Tâm</p>}
          {near && <p className="text-sm">Tiện ích: gần {near}.</p>}
          <iframe title="Bản đồ" className="h-40 w-full shrink-0 rounded-lg border lg:h-auto lg:min-h-32 lg:flex-1" src={`https://maps.google.com/maps?q=${encodeURIComponent(h.address)}&output=embed`} />
        </div>
        <aside className="min-h-0 space-y-3 lg:overflow-y-auto">
          <h2 className="font-bold">Liên hệ ngay</h2>
          <p className="text-xl font-extrabold text-brand">{PHONE}</p>
          <a className="btn w-full" href={`tel:${PHONE.replace(/ /g, '')}`}>Gọi ngay</a>
          <a className="btn w-full !bg-white !text-brand ring-1 ring-brand" href={ZALO} target="_blank" rel="noreferrer">Nhắn tin</a>
          <h2 className="border-t pt-3 font-bold">Thông tin khác</h2>
          <p className="text-sm">Pháp lý: {h.hasRedBook ? 'Có sổ đỏ' : 'Chưa có sổ'}<br />Hướng nhà: {h.direction || '—'}<br />Tình trạng: {h.byOwner ? 'Chính chủ' : 'Ký gửi'}</p>
        </aside>
      </div>
    </div>)
}
