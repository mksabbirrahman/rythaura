import {Apple,Disc3,Facebook,Instagram,Link as LinkIcon,Music,Youtube,Headphones} from 'lucide-react';
import {Release,Links,artistName} from './data';
import site from './data/site.json';
const icons:Record<string,typeof Music> = {Spotify:Music,'Apple Music':Apple,'YouTube Music':Headphones,Deezer:Disc3,YouTube:Youtube,Facebook,Instagram};

export function IconLinks({links}:{links:Links}) {
  return <ul className="icon-links">{Object.entries(links).filter(([,u])=>/^https?:\/\//i.test(u||'')).map(([n,u])=>{
    const I = icons[n] ?? LinkIcon;
    return <li key={n}><a href={u} target="_blank" rel="noopener noreferrer"><I size={16}/><span>{n}</span></a></li>;
  })}</ul>;
}
export const Social = () => <IconLinks links={site.social}/>;

export function Card({r}:{r:Release}) {
  return <a href={`#/releases/${r.id}`} className="release-card">
    <div className="release-artwork"><img src={r.artwork} alt={`${r.title} artwork`} loading="lazy"/></div>
    <h3>{r.title}</h3><p>{artistName(r.artistId)}</p><p className="release-meta">{r.genre} · {r.date}</p>
  </a>;
}
export const Empty = ({text}:{text:string}) => <p className="border-y border-white/15 py-10 text-lg">{text}</p>;
