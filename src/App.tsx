import {useEffect,useState} from 'react';
import {ArrowUpRight,Menu,X} from 'lucide-react';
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
  const links = [...nav.map(n=><a key={n} href={href(n)}>{n}</a>), <a key="portal" href="portal/index.html">Artist Portal</a>];
  return <>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#/" aria-label="RythAura home"><img src="logo.png" alt="" className="brand-mark"/><span>RYTHAURA</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{links}</nav>
        <div className="flex items-center gap-3">
          <a className="header-cta" href="#/submit">Submit Music <ArrowUpRight size={16}/></a>
          <button className="menu-button" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
        </div>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">{links}</nav>}
    </header>
    <main id="main-content" key={hash} className="page">{views[page] ?? <Home/>}</main>
    <footer className="site-footer">
      <div className="footer-grid">
        <div><p className="footer-brand">RYTHAURA</p><p className="footer-tagline">Where Rhythm Meets Aura.</p></div>
        <nav className="footer-nav" aria-label="Footer navigation">{links}</nav>
        <div className="footer-social"><Social/></div>
      </div>
      <div className="footer-bottom"><p>© 2026 RythAura. All Rights Reserved.</p><p>Independent Music Label & Distribution</p></div>
    </footer>
  </>;
}
