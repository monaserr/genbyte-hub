export default function Footer({brand,tag,links,dark}){return(
<footer className={(dark?'bg-neutral-950 text-neutral-300':'bg-neutral-950 text-neutral-300')+' mt-0'}>
 <div className="mx-auto max-w-7xl px-5 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
  <div><div className="text-2xl font-black text-white">{brand}</div><p className="mt-3 text-sm leading-6">{tag}</p></div>
  {links.map(c=>(<div key={c.h}><h4 className="font-bold text-white mb-3">{c.h}</h4><ul className="space-y-2 text-sm">{c.items.map(i=><li key={i}><a className="hover:text-white" href="#top">{i}</a></li>)}</ul></div>))}
 </div>
 <div className="border-t border-white/10 py-5 text-center text-sm">© {new Date().getFullYear()} {brand} · Powered by <a className="font-black text-white underline underline-offset-4" href="https://www.linkedin.com/in/mohamed-nasser-9588a533b" target="_blank" rel="noreferrer">MNX</a></div>
</footer>)}
