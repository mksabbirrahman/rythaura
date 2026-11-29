import {useEffect,useState} from 'react';
import {Menu,X} from 'lucide-react';
import {Home,Releases,Artists,About,Distribution,Contact,Submit} from './pages';
import {Social} from './components';
const nav = ['Home','Releases','Artists','About','Distribution','Contact'];
const href = (n:string) => `#/${n==='Home'?'':n.toLowerCase()}`;

export default function App() {
  const [hash,setHash] = useState(location.hash), [open,setOpen] = useState(false);
  useEffect(()=>{ const f=()=>{setHash(location.hash);setOpen(false);scrollTo(0,0)}; addEventListener('hashchange',f); return ()=>removeEventListener('hashchange',f); },[]);
  const [,page='',id] = hash.split('/');
  useEffect(()=>{ document.title = page ? `${page[0].toUpperCase()+page.slice(1)} | RythAura` : 'RythAura | Independent Music Label'; },[page]);
  const views:Record<string,JSX.Element> = {releases:<Releases id={id}/>,artists:<Artists/>,about:<About/>,distribution:<Distribution/>,contact:<Contact/>,submit:<Submit/>};
  const links = [...nav.map(n=><a key={n} href={href(n)} className="hover:text-white">{n}</a>), <a key="portal" href="portal/index.html" className="hover:text-white">Artist Portal</a>];
  return <>
    <header className="sticky top-0 z-10 bg-ink/95 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between gap-4">
        <a href="#/"><img src="logo.png" alt="RythAura home" className="h-14"/></a>
        <nav className="hidden lg:flex gap-5">{links}</nav>
        <div className="flex items-center gap-3">
          <a className="btn solid !px-4 !py-2" href="#/submit">Submit Music</a>
          <button className="lg:hidden text-white" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
        </div>
      </div>
      {open && <nav className="lg:hidden flex flex-col gap-3 px-5 pb-5">{links}</nav>}
    </header>
    <main key={hash} className="page max-w-6xl mx-auto px-5 py-16">{views[page] ?? <Home/>}</main>
    <footer className="bg-coal px-5 py-14"><div className="max-w-6xl mx-auto space-y-3">
      <p className="font-display text-white text-4xl">RYTHAURA</p><p>Where Rhythm Meets Aura.</p><p>Independent Music Label & Distribution.</p>
      <nav className="flex flex-wrap gap-4">{links}</nav><Social/><p className="text-sm">© 2026 RythAura. All Rights Reserved.</p>
    </div></footer>
  </>;
}
