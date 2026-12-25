import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Clapperboard, PenTool, Play, Code, Database, Wrench, Users, TrendingUp, Menu, X, ArrowUp, ExternalLink, Mail, Linkedin, Github, MessageCircle, Phone, Send, UserRound } from 'lucide-react'
import { profile as me, services, projects, filters, development, jobs, freelance } from './data'
import './style.css'

const icons = { Clapperboard, PenTool, Youtube: Play, Code, Database, Wrench, Users }
const nav = ['Home','About','Services','Portfolio','Experience','Contact']
const ytId = u => u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)?.[1]
const ext = u => u.startsWith('http') ? { target:'_blank', rel:'noreferrer' } : {}
const Cv = () => me.cv ? <a className="link" href={me.cv} download>Download CV</a> : null

function Header() {
  const [open,setOpen] = useState(false), [active,setActive] = useState('home'), [p,setP] = useState(0)
  useEffect(() => {
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setP(max ? scrollY / max : 0)
      let cur = 'home'
      nav.forEach(n => { const el = document.getElementById(n.toLowerCase()); if (el && el.getBoundingClientRect().top < 140) cur = el.id })
      setActive(max - scrollY < 4 ? 'contact' : cur)
    }
    addEventListener('scroll', scroll, { passive:true }); scroll()
    return () => removeEventListener('scroll', scroll)
  }, [])
  return <>
    <header>
      <i className="progress" style={{ transform:`scaleX(${p})` }} />
      <a className="logo" href="#home">Getayawkal Befkadu</a>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'open' : ''}>
        {nav.map(n => <a key={n} href={'#'+n.toLowerCase()} className={active === n.toLowerCase() ? 'on' : ''} onClick={() => setOpen(false)}>{n}</a>)}
        <Cv/><a className="btn small" href="#contact" onClick={() => setOpen(false)}>Hire me</a>
      </nav>
    </header>
    {p > .15 && <a className="top" href="#home" aria-label="Back to top"><ArrowUp/></a>}
  </>
}

const vmId = u => u.match(/vimeo\.com\/(\d+)/)?.[1]

function Portfolio({ filter, setFilter }) {
  const [open,setOpen] = useState(null), dialog = useRef()
  useEffect(() => { if (open) dialog.current.showModal() }, [open])
  const list = projects.filter(p => filter === 'All Projects' || p.category === filter)
  return <section id="portfolio"><h2>Portfolio</h2>
    <div className="filters">{filters.map(f => <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}</div>
    <div className="grid three fade" key={filter}>{list.map(p => { const play = p.src || p.video; return <article className="project" key={p.title}>
      <div className="preview"><span aria-hidden="true">{p.title}</span>
        {p.image && <img src={p.image} alt="" loading="lazy" onError={e => e.target.remove()}/>}
        {play && <button className="play" onClick={() => setOpen(p)} aria-label={'Play '+p.title}><Play/></button>}</div>
      <p className="cat">{p.category}</p><h3>{p.title}</h3><p>{p.text}</p>
      {play ? <button className="btn ghost small" onClick={() => setOpen(p)}>View project</button> : <a className="btn ghost small" href={p.url} {...ext(p.url)}>{p.cta || 'View project'} <ExternalLink size={15}/></a>}
    </article> })}</div>
    {open && <dialog ref={dialog} className={open.tall ? 'tall' : ''} onClose={() => setOpen(null)} aria-label={open.title}>
      <button className="btn ghost small" onClick={() => dialog.current.close()}>Close</button>
      {open.video ? <video src={open.video} poster={open.image} controls autoPlay playsInline/>
        : <iframe src={open.src} title={open.title} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen/>}
      {open.link && <a className="link" href={open.link} {...ext(open.link)}>Video not loading? Open it on Vimeo</a>}
    </dialog>}
  </section>
}

function Jobs({ list }) {
  return list.map(j => <article className="job" key={j.org+j.role}><p>{j.period}</p><h3>{j.org}</h3><h4>{j.role}</h4><ul>{j.points.map(x => <li key={x}>{x}</li>)}</ul></article>)
}

function Form() {
  const key = import.meta.env.VITE_WEB3FORMS_KEY
  const [status,setStatus] = useState('')
  if (!key && !me.email) return <p className="card">Call me or send a message on Telegram.</p>
  async function send(e) {
    e.preventDefault()
    const form = e.target, data = Object.fromEntries(new FormData(form))
    if (!key) { location.href = `mailto:${me.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`${data.message}\n\n${data.name}\n${data.email}`)}`; return }
    setStatus('Sending…')
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method:'POST', headers:{ 'Content-Type':'application/json', Accept:'application/json' }, body:JSON.stringify({ access_key:key, ...data }) })
      if (!(await r.json()).success) throw 0
      form.reset(); setStatus('Message sent. Thank you.')
    } catch { setStatus('Message not sent. Please try again or contact me on LinkedIn.') }
  }
  return <form onSubmit={send}>
    <label>Full name<input name="name" required autoComplete="name"/></label>
    <label>Email address<input name="email" type="email" required autoComplete="email"/></label>
    <label>Subject<input name="subject" required/></label>
    <label>Message<textarea name="message" rows="5" required/></label>
    <button className="btn">{key ? 'Send message' : 'Open in email app'}</button>
    <p role="status">{status}</p>
  </form>
}

function App() {
  const [filter,setFilter] = useState('All Projects')
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e,i) => {
      e.target.animate([{ opacity:0, translate:'0 32px' },{ opacity:1, translate:'0 0' }], { duration:600, delay:i*90, easing:'ease-out', fill:'backwards' })
      io.unobserve(e.target)
    }), { threshold:.15 })
    document.querySelectorAll('section:not(.hero) h2, .card, .project, .video, .job').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return <><Header/><main>
    <section id="home" className="hero">
      <div>
        <h1>Getayawkal Befkadu</h1>
        <p className="roles">IT Professional | Web Developer | ERP System Administrator | Video Editor | Digital Creator</p>
        <p className="tagline">Building digital solutions. Supporting technology. Creating experiences.</p>
        <p>I combine technical expertise and creative thinking to solve business challenges, build digital experiences, manage enterprise systems, and create engaging content.</p>
        <div className="actions"><a className="btn" href="#contact">Hire me</a><a className="btn ghost" href="#portfolio">View my work</a><a className="btn ghost" href="#portfolio" onClick={() => setFilter('Video Editing for YouTube')}>Watch videos</a><Cv/></div>
      </div>
      <div className="stage"><div className="portrait">{me.photo ? <img src={me.photo} alt="Getayawkal Befkadu" width="432" height="648"/> : <span aria-hidden="true">GB</span>}</div>{[Code,Database,Play].map((I,i) => <span className="badge" key={i} aria-hidden="true"><I/></span>)}</div>
    </section>
    <section id="about" className="split"><div><h2>Technical by practice, creative by nature</h2><div className="orbit" aria-hidden="true"><b>GB</b>{[Code,Database,Clapperboard,Wrench,TrendingUp,PenTool].map((I,i) => <span key={i} style={{ '--a': i*60+'deg' }}><i><I/></i></span>)}</div></div><div>
      <p>I am a technology-driven professional combining IT infrastructure support, production ERP system administration, web development and digital content creation.</p>
      <p>At Waryt Wood Works I work as an HR Officer, with two years in that role, and handle IT support and production ERP system administration. I also develop websites and produce video content for digital platforms and businesses.</p><p>I am also currently studying Marketing &amp; Sales at Muyalogy.com.</p>
    </div></section>
    <section id="services"><h2>Services</h2><div className="grid three">{services.map(([i,t,d,pts,f]) => { const I = icons[i]; return <article className="card" key={t}><I/><h3>{t}</h3><p>{d}</p><ul>{pts.map(x => <li key={x}>{x}</li>)}</ul><a className="link" href="#portfolio" onClick={() => setFilter(f)}>See related work</a></article> })}</div>
      <h3 className="more">Also part of my background</h3>
      <div className="grid two"><article className="card"><Users/><h3>Human resources</h3><p>Two years of experience as an HR Officer at Waryt Wood Works.</p></article>
      <article className="card"><TrendingUp/><h3>{development.title}</h3><p><b>{development.status}</b> at {development.org}. Professional development, not an employed role.</p></article></div>
    </section>
    <Portfolio filter={filter} setFilter={setFilter}/>
    <section id="experience"><h2>Experience</h2><Jobs list={jobs}/><h3 className="more">Current studies</h3><article className="job"><p>{development.status}</p><h3><TrendingUp size={20}/> {development.title}</h3><h4>{development.org}</h4><p>{development.text}</p></article>{freelance.length > 0 && <><h2>Freelance and other work</h2><Jobs list={freelance}/></>}</section>
    <section id="references"><h2>References</h2><div className="grid two"><article className="card"><UserRound/><h3>Alem Kassa</h3></article><article className="card"><UserRound/><h3>General Manager</h3><p>Waryt Wood Works</p><a className="link" href="tel:+251936010748">+251 93 601 0748</a></article></div></section>
    <section id="why"><h2>Why work with me</h2><div className="grid two">{[
      ['Technical and creative','One person who understands both your systems and your content.'],
      ['Business technology experience','Hands-on work with production ERP and everyday IT in a working company.'],
      ['Independent problem solver','I investigate issues and work through them on my own.'],
      ['Quality and learning','I care about the details and keep improving my skills.']
    ].map(([t,d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></section>
    <section id="services" className="grid two">
      <div className="card"><h3>For companies and recruiters</h3><p>IT support, ERP system administration, web development and business technology solutions.</p><a className="btn" href="#contact">Hire me</a></div>
      <div className="card"><h3>For freelance clients</h3><p>Video editing, YouTube editing, content creation and website development.</p><a className="btn" href="#contact">Let’s work together</a></div>
    </section>
    <section id="contact" className="split"><div><h2>Have a project in mind? Let’s build something great.</h2>
      <p className="actions">{me.email && <a className="link" href={'mailto:'+me.email}>{me.email}</a>}{me.phone && <a className="link" href={'tel:'+me.phone}>+251 932 298 929</a>}<a className="link" href={me.telegram} {...ext(me.telegram)}>Telegram</a>{me.whatsapp && <a className="link" href={'https://wa.me/'+me.whatsapp} {...ext('http')}>WhatsApp</a>}<a className="link" href={me.linkedin} {...ext(me.linkedin)}>LinkedIn</a><a className="link" href={me.github} {...ext(me.github)}>GitHub</a></p></div><Form/></section>
  </main><footer><div className="foot">
  <div><h3>Getayawkal Befkadu</h3><p>IT Professional | Web Developer | ERP Administrator | Digital Creator</p><p>Practical technology support and creative digital work for businesses and creators.</p></div>
  <div><h4>Quick navigation</h4>{[['Home','home'],['About','about'],['Skills','services'],['Portfolio','portfolio'],['Experience','experience'],['Contact','contact']].map(([t,h]) => <a key={h} href={'#'+h}>{t}</a>)}</div>
  <div><h4>Services</h4>{['Video Editing for YouTube','Creative Video Editing','Content Creation','Web Development','ERP Administration','IT Support'].map(x => <a key={x} href="#services">{x}</a>)}</div>
  <div><h4>Connect with me</h4>
    <a href={me.linkedin} {...ext(me.linkedin)}><Linkedin/>LinkedIn</a><a href={me.github} {...ext(me.github)}><Github/>GitHub</a>
    {me.email && <a href={'mailto:'+me.email}><Mail/>Email</a>}
    {me.whatsapp && <a href={'https://wa.me/'+me.whatsapp} {...ext('http')}><MessageCircle/>WhatsApp</a>}
    <a href={me.telegram} {...ext(me.telegram)}><Send/>Telegram</a><a href={'tel:'+me.phone}><Phone/>+251 932 298 929</a></div>
  </div><div className="bottom"><span>© {new Date().getFullYear()} Getayawkal Befkadu</span><a href="#home"><ArrowUp/>Back to top</a></div></footer></>
}
createRoot(document.getElementById('root')).render(<App/>)
