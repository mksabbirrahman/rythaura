import {FormEvent,useState} from 'react';
import {releases,artists,artistName} from './data';
import {Card,Empty,IconLinks,Social} from './components';
import site from './data/site.json';

export function Home() {
  const f = releases[0];
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Independent Music Label</p>
        <h1>Where rhythm<br/><em>meets aura.</em></h1>
        <p className="hero-description">An independent label discovering, developing, and distributing music without boundaries.</p>
        <div className="flex flex-wrap gap-3"><a className="btn solid" href="#/releases">Explore Releases</a><a className="btn" href="#/submit">Submit Your Music</a></div>
      </div>
      {f ? <div className="hero-feature"><div className="feature-label"><span>Featured release</span><span>{f.genre}</span></div><Card r={f}/></div> : <div className="hero-logo"><img src="logo.png" alt="RythAura" /></div>}
    </section>
    <section className="section releases-section"><div className="section-heading"><div><p className="eyebrow">From the catalogue</p><h2>Latest releases</h2></div><a className="text-link" href="#/releases">View all releases</a></div><Grid n={6}/></section>
  </>;
}
const Grid = ({n}:{n?:number}) => releases.length
  ? <div className="grid">{releases.slice(0,n).map(r=><Card key={r.id} r={r}/>)}</div>
  : <Empty text="Our first releases are on the way."/>;

export function Releases({id}:{id?:string}) {
  const r = releases.find(x=>x.id===id);
  if (!r) return <><h2>Releases</h2><Grid/></>;
  return <div className="grid md:grid-cols-2 gap-10">
    <img src={r.artwork} alt={`${r.title} artwork`} className="w-full"/>
    <div><h2>{r.title}</h2><p className="text-white text-xl">{artistName(r.artistId)}</p><p>{r.genre}, released {r.date}</p><IconLinks links={r.links}/></div>
  </div>;
}

export const Artists = () => <><h2>Artists</h2>{artists.length ? <div className="grid md:grid-cols-2 gap-10">{artists.map(a=>
  <article key={a.id}><img src={a.photo} alt={a.name} loading="lazy" className="w-full aspect-[4/5] object-cover grayscale"/>
    <h3 className="text-3xl mt-4">{a.name}</h3><p>{a.bio}</p><IconLinks links={a.links}/>
    <ul>{releases.filter(r=>r.artistId===a.id).map(r=><li key={r.id}><a className="underline" href={`#/releases/${r.id}`}>{r.title}</a></li>)}</ul>
  </article>)}</div> : <Empty text="Our artist roster will be announced soon."/>}</>;

export const About = () => <div className="max-w-3xl text-lg space-y-6"><h2>About RythAura</h2>
  <p>RythAura is an independent record label and music publishing and distribution brand, built for music that deserves to travel.</p>
  <p>Our mission is to support independent musicians, help artists release music globally, keep royalty arrangements transparent, protect music ownership and copyrights, and build long-term artist relationships.</p>
  <h3 className="text-2xl">Distribution is not ownership</h3>
  <p>Distributing your music means delivering it to streaming platforms. It does not transfer your copyright to us. RythAura claims no ownership of any music unless a written agreement says so.</p>
</div>;

const services = [
  ['Digital Music Distribution','Prepare and send your singles, EPs and albums to digital stores.'],
  ['Global Streaming Platform Delivery','Delivery to streaming services across international markets.'],
  ['Music Release Management','Plan dates, artwork and assets for each release.'],
  ['Metadata & Copyright Administration','Keep credits, codes and rights information accurate.'],
  ['Royalty Management','Track and report earnings under agreed terms.'],
  ['Independent Artist Support','Practical guidance from demo to release day.']];
export const Distribution = () => <><h2>Distribution services</h2>
  <ul className="grid md:grid-cols-2 gap-x-12">{services.map(([t,d])=><li key={t} className="border-t border-white/15 py-6"><h3 className="text-2xl">{t}</h3><p>{d}</p></li>)}</ul>
  <a className="btn solid mt-8" href="#/submit">Distribute Your Music With Us</a></>;

export const Contact = () => <><h2>Contact</h2><a className="text-2xl text-white underline break-all" href={`mailto:${site.email}`}>{site.email}</a><Social/></>;

const fields = [['name','Artist / Band Name','text'],['email','Contact Email','email'],['project','Song / Project Name','text'],['genre','Music Genre','text'],['link','Streaming or Demo Link','url']];
export function Submit() {
  const [status,setStatus] = useState(''), [busy,setBusy] = useState(false);
  async function send(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    if (!site.formEndpoint) {
            const body = [...fields.map(x=>x[0]),'message'].map(k=>`${k}: ${data.get(k)}`).join('\n');
      window.location.href = `mailto:${site.email}?subject=Demo submission&body=${encodeURIComponent(body)}`;
      return setStatus('Your email app should open. Press send there to finish your submission.');
    }
    setBusy(true);
    try {
      const res = await fetch(site.formEndpoint,{method:'POST',body:data,headers:{Accept:'application/json'}});
      if (!res.ok) throw new Error();
      form.reset(); setStatus('Thank you. RythAura has received your submission.');
    } catch { setStatus('Your submission was not sent. Please try again or email us.'); }
    setBusy(false);
  }
  return <form onSubmit={send} className="max-w-xl space-y-4"><h2>Submit your music</h2>
    {fields.map(([n,l,t])=><label key={n} className="block">{l}<input className="field" name={n} type={t} required/></label>)}
    <label className="block">Message<textarea className="field" name="message" rows={5}/></label>
    <button className="btn solid" disabled={busy}>{busy?'Sending…':'Send submission'}</button>
    <p role="status" className="text-white">{status}</p></form>;
}
