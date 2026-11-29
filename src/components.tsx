import {Apple,Disc3,Facebook,Instagram,Link as LinkIcon,Music,Youtube,Headphones} from 'lucide-react';
import {Release,Links,artistName} from './data';
import site from './data/site.json';
const icons:Record<string,typeof Music> = {Spotify:Music,'Apple Music':Apple,'YouTube Music':Headphones,Deezer:Disc3,YouTube:Youtube,Facebook,Instagram};

export function IconLinks({links}:{links:Links}) {
  return <ul className="flex flex-wrap gap-4 my-3">{Object.entries(links).filter(([,u])=>u).map(([n,u])=>{
    const I = icons[n] ?? LinkIcon;
    return <li key={n}><a href={u} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-sm hover:text-white"><I size={16}/>{n}</a></li>;
  })}</ul>;
}
export const Social = () => <IconLinks links={site.social}/>;

export function Card({r}:{r:Release}) {
  return <a href={`#/releases/${r.id}`} className="group block">
    <div className="overflow-hidden bg-coal"><img src={r.artwork} alt={`${r.title} artwork`} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"/></div>
    <h3 className="mt-3 text-xl">{r.title}</h3><p>{artistName(r.artistId)}</p><p className="text-sm">{r.genre}, {r.date}</p>
  </a>;
}
export const Empty = ({text}:{text:string}) => <p className="border-y border-white/15 py-10 text-lg">{text}</p>;
