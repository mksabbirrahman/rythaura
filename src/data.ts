import r from './data/releases.json';
import a from './data/artists.json';
export type Links = Record<string, string>;
export type Release = {id:string;title:string;artistId:string;date:string;genre:string;artwork:string;links:Links};
export type Artist = {id:string;name:string;bio:string;photo:string;links:Links};
// The editor saves "/covers/x.jpg"; GitHub Pages project sites need relative paths.
const rel = (p='') => p.replace(/^\//,'');
export const artists = (a as unknown as Artist[]).map(x=>({...x,photo:rel(x.photo),links:x.links??{}}));
const artistKey = (v:string) => artists.find(x=>x.id===v || x.name===v)?.id ?? v;
export const releases = (r as unknown as Release[]).map(x=>({...x,artistId:artistKey(x.artistId),artwork:rel(x.artwork),links:x.links??{}}))
  .sort((x,y)=>y.date.localeCompare(x.date));
export const artistName = (id:string) => artists.find(x=>x.id===id)?.name ?? id;
