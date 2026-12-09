'use client'

import { useState } from 'react'
import { ArrowRight, CalendarDays, HandHeart, Menu, Scale, ShieldCheck, X } from 'lucide-react'

const values = [
  { icon: Scale, title: 'Fair wages', text: 'A living wage that keeps pace with the real cost of life.' },
  { icon: ShieldCheck, title: 'Social security', text: 'Protection for every worker, in every kind of work.' },
  { icon: HandHeart, title: 'Dignity at work', text: 'Respect, safety, and a voice in the decisions that affect us.' },
]

const updates = [
  { date: '12 Sep 2024', tag: 'Campaign', title: 'A safer workplace starts with a worker’s voice', color: 'red' },
  { date: '28 Aug 2024', tag: 'Solidarity', title: 'Building stronger unions across all 77 districts', color: 'blue' },
  { date: '06 Aug 2024', tag: 'Press', title: 'Why social security must reach informal workers', color: 'yellow' },
]

const organizationDocs = [
  { title: 'स्वतन्त्र संचार तथा छापाखाना श्रमिक संगठन', src: '/pdfs/org-1.pdf' },
  { title: 'प्रजातान्त्रिक स्वास्थ्यकर्मी श्रमिक संगठन', src: '/pdfs/org-2.pdf' },
  { title: 'राष्ट्रिय सौन्दर्य स्वरोजगार श्रमिक संघ', src: '/pdfs/org-3.pdf' },
  { title: 'लोकतान्त्रिक खानी मजदुर संगठन', src: '/pdfs/org-4.pdf' },
  { title: 'लोकतान्त्रिक स्वरोजगार ट्याक्सी मजदुर संगठन-स्वतन्त्रको', src: '/pdfs/org-5.pdf' },
  { title: 'स्वतन्त्र गार्मेन्ट सिलाई श्रमिक सगठनको', src: '/pdfs/org-6.pdf' },
  { title: 'स्वतन्त्र यातायात श्रमिक सगठनको', src: '/pdfs/org-7.pdf' },
  { title: 'स्वतन्त्र वैदेशीक रोजगार श्रमिक', src: '/pdfs/org-8.pdf' },
]

export default function Page() {
  const [open, setOpen] = useState(false)

  return (
    <main className="site-shell">
      <div className="topline"><span>Independent. Democratic. Worker-led.</span><span>Worker helpline: <strong>9851349462</strong></span></div>
      <header className="nav-wrap">
        <a href="#home" className="brand" aria-label="SITUC Nepal home"><img className="brand-logo" src="/logo.png" width="72" height="72" loading="eager" alt="SITUC Nepal logo" /><span><b>SITUC</b><small>NEPAL</small></span></a>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
        <nav className={open ? 'nav-links is-open' : 'nav-links'}>
          <a href="#about" onClick={() => setOpen(false)}>About us</a><a href="#values" onClick={() => setOpen(false)}>Our values</a><a href="#updates" onClick={() => setOpen(false)}>Updates</a><a href="#contact" onClick={() => setOpen(false)}>Contact</a>
          <a href="https://situc-frontent.vercel.app/" className="nav-cta" onClick={() => setOpen(false)}>Join the union <ArrowRight size={16} /></a>
        </nav>
      </header>

      <section id="home" className="hero section-pad">
        <div className="hero-copy"><p className="eyebrow"><span /> Socialists Independent Trade Union Confederation</p><h1>Work should build a life, <em>not just a living.</em></h1><p className="hero-text">SITUC Nepal is a democratic confederation standing shoulder-to-shoulder with workers across all 77 districts. Together, we are building workplaces rooted in dignity, fairness, and solidarity.</p><div className="hero-actions"><a className="button button-dark" href="#join">Stand with us <ArrowRight size={17} /></a><a className="text-link" href="#about">Learn our story <ArrowRight size={15} /></a></div></div>
        <div className="hero-note"><div className="note-top"><span className="sun-dot" /><span>Our belief</span></div><p>“No worker should have to choose between putting food on the table and being treated with respect.”</p><div className="note-line" /><small>— SITUC Nepal, founded 2012</small></div>
      </section>

      <section className="stats"><div><strong>150k<span>+</span></strong><small>active members</small></div><div><strong>28</strong><small>affiliated federations</small></div><div><strong>55<span>+</span></strong><small>district committees</small></div><div><strong>77</strong><small>districts, one voice</small></div></section>

      <section id="about" className="about section-pad"><div className="section-kicker">01 / Who we are</div><div className="about-grid"><div><h2>When we stand together, <em>we move things forward.</em></h2></div><div className="about-body"><p>From construction sites and factories to buses, farms, and homes, workers keep Nepal moving. SITUC exists to make sure the people doing that work are heard, protected, and valued.</p><p>We are independent from political parties, accountable to our members, and committed to practical change that reaches every worker — including those often left out.</p><a className="text-link" href="#values">What guides us <ArrowRight size={15} /></a><div className="about-docs"><h3>Our other oginazations and their details</h3><div className="pdf-grid">{organizationDocs.map((doc) => <article className="pdf-card" key={doc.src}><p>{doc.title}</p><iframe src={doc.src} title={doc.title} loading="lazy" /><a href={doc.src} target="_blank" rel="noreferrer">Open PDF <ArrowRight size={14} /></a></article>)}</div></div></div></div></section>

      <section id="values" className="values section-pad"><div className="section-kicker">02 / What we stand for</div><div className="values-heading"><h2>Rights are not a privilege.<br /><em>They are the starting point.</em></h2><p>Our work is simple to say and hard to ignore: make decent work possible for everyone.</p></div><div className="value-grid">{values.map(({ icon: Icon, title, text }, index) => <article className="value-card" key={title}><div className={`value-icon icon-${index}`}><Icon size={21} /></div><span className="value-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p><a href="#join" aria-label={`Learn more about ${title}`}><ArrowRight size={16} /></a></article>)}</div></section>

      <section id="updates" className="updates section-pad"><div className="section-kicker">03 / From the movement</div><div className="updates-head"><h2>What we’re doing,<br /><em>together.</em></h2><a className="text-link" href="#updates">See all updates <ArrowRight size={15} /></a></div><div className="update-list">{updates.map((update) => <article className="update-row" key={update.title}><div className={`update-date ${update.color}`}><CalendarDays size={16} /><span>{update.date}</span></div><div><span className="tag">{update.tag}</span><h3>{update.title}</h3></div><ArrowRight className="row-arrow" size={20} /></article>)}</div></section>

      <section id="join" className="join section-pad"><div><p className="eyebrow light"><span /> There is strength in numbers</p><h2>Have a say in the future of work.</h2><p>Whether you are a worker, a federation, or simply someone who believes in fairness, there is a place for you in this movement.</p></div><a className="button button-yellow" href="https://situc-frontent.vercel.app/">Join the union <ArrowRight size={17} /></a></section>

      <footer id="contact" className="footer section-pad"><div className="footer-brand"><a href="#home" className="brand"><img className="brand-logo" src="/logo.png" width="72" height="72" loading="lazy" alt="SITUC Nepal logo" /><span><b>SITUC</b><small>NEPAL</small></span></a><p>Building dignity at work,<br />one voice at a time.</p></div><div className="footer-col"><span>Visit us</span><p>Central Secretariat<br />Jayabagashori-07, Kathmandu<br />Nepal</p></div><div className="footer-col"><span>Reach out</span><p><a href="tel:9851349462">9851349462</a><br /><a href="mailto:situc.nepal.10@gmail.com">situc.nepal.10@gmail.com</a></p></div><div className="footer-col"><span>Follow the movement</span><p className="socials"><a href="#contact">Facebook</a><a href="#contact">YouTube</a><a href="#contact">X / Twitter</a></p></div><div className="footer-bottom"><span>© 2024 SITUC Nepal</span><span>Made for every worker.</span></div></footer>
    </main>
  )
}

