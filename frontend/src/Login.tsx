import { FormEvent, useState } from 'react'
import { call } from './api'
import { Logo } from './Brand'

const css = `
.cloud{position:absolute;left:0;width:180px;height:56px;border-radius:99px;background:#fff;animation:drift linear infinite}
.cloud::before,.cloud::after{content:'';position:absolute;border-radius:50%;background:#fff}
.cloud::before{width:80px;height:80px;left:28px;top:-36px}.cloud::after{width:60px;height:60px;right:30px;top:-24px}
@keyframes drift{from{transform:translateX(-260px)}to{transform:translateX(100vw)}}
@keyframes float{50%{transform:translateY(-10px)}}
.float{animation:float 5s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.cloud,.float{animation:none}}`

export default function Login({ onDone }: { onDone: () => void }) {
  const [error, setError] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    try {
      const r = await call<{ token: string }>('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) })
      sessionStorage.setItem('token', r.token); onDone()
    } catch (err) { setError((err as Error).message) }
  }
  return (
    <div className="relative flex min-h-[calc(100vh-72px)] items-center justify-center overflow-hidden bg-gradient-to-b from-sky-500 via-sky-300 to-sky-100 p-4">
      <style>{css}</style>
      {[[6, 38, 0, 1], [20, 55, -30, .7], [68, 46, -12, .9], [84, 34, -22, 1], [45, 70, -50, .5]].map(([top, sec, delay, opacity]) =>
        <div key={top} aria-hidden="true" className="cloud" style={{ top: `${top}%`, animationDuration: `${sec}s`, animationDelay: `${delay}s`, opacity }} />)}
      <div className="float relative w-full max-w-sm">
        <form onSubmit={submit} className="flex flex-col gap-4 rounded-3xl bg-white/90 p-8 shadow-2xl backdrop-blur">
          <Logo />
          <h1 className="text-center text-xl font-bold text-navy">Chào Mây Xanh ☁️</h1>
          <label className="text-sm font-semibold">Email<input className="input mt-1" name="email" type="email" required /></label>
          <label className="text-sm font-semibold">Mật khẩu<input className="input mt-1" name="password" type="password" required /></label>
          <button className="btn">Đăng nhập</button>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        </form>
      </div>
    </div>)
}
