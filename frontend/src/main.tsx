import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Home as HomeIcon, Mail, CircleUser } from 'lucide-react'
import './index.css'
import Home from './Home'
import Detail from './Detail'
import Admin from './Admin'
import News from './News'
import { Logo, Footer } from './Brand'

function App() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const on = () => { setHash(location.hash); if (location.hash !== '#contact') scrollTo(0, 0) }
    addEventListener('hashchange', on); return () => removeEventListener('hashchange', on)
  }, [])
  const [logged, setLogged] = useState(!!sessionStorage.getItem('token'))
  useEffect(() => {
    const on = () => setLogged(!!sessionStorage.getItem('token'))
    addEventListener('auth', on); return () => removeEventListener('auth', on)
  }, [])
  const link = 'flex items-center gap-2 py-2 font-semibold hover:text-brand'
  return (<>
    <header className="flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-3 md:px-10 lg:h-[72px]">
      <a href="#"><Logo /></a>
      <nav className="flex gap-6 text-sm text-navy">
        <a href="#" className={`${link} border-b-2 ${hash && hash !== '#contact' ? 'border-transparent' : 'border-brand text-brand'}`}><HomeIcon size={18} />Trang chủ</a>
        <a href="#contact" className={link}><Mail size={18} />Liên hệ</a>
        <a href="#news" className={`${link} border-b-2 ${hash.startsWith('#news') ? 'border-brand text-brand' : 'border-transparent'}`}>Thị trường BĐS</a>
      </nav>
      <a href="#admin" className="flex items-center gap-2 text-sm text-navy"><CircleUser />{logged ? 'Quản trị' : 'Đăng nhập'}</a>
    </header>
    {hash.startsWith('#house/') ? <Detail key={hash} id={hash.slice(7)} /> : hash.startsWith('#news') ? <News id={hash.split('/')[1]} /> : hash === '#admin' ? <Admin /> : <Home />}
    {hash !== '#admin' && <Footer />}
  </>)
}
createRoot(document.getElementById('root')!).render(<App />)
