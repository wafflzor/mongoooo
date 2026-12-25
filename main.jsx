import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Menu, X, ShieldCheck, Sparkles, Layers3 } from 'lucide-react'
import './style.css'

const products = [
  { name: 'CHUOOK', type: 'Artificial intelligence', copy: 'A new way to explore ideas, get help, and make progress with AI.', status: 'In development' },
  { name: 'More to come', type: 'Future products', copy: 'We are building a growing ecosystem of thoughtful digital products.', status: 'Coming soon' }
]
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return <main>
    <header className="nav wrap">
      <a className="brand" href="#home"><img src="/wafflzor-logo.png" onError={e=>e.currentTarget.style.display='none'} alt="WAFFLZOR logo"/><span>WAFFLZOR</span></a>
      <nav id="primary-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <a href="#about" onClick={closeMenu}>About</a><a href="#products" onClick={closeMenu}>Products</a><a href="#technology" onClick={closeMenu}>Technology</a><a href="#research" onClick={closeMenu}>Research</a><a href="#careers" onClick={closeMenu}>Careers</a><a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>
      <a className="nav-cta" href="#products">Explore <ArrowUpRight size={15}/></a>
      <button className="menu" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero wrap" id="home">
      <div className="eyebrow"><span className="dot"></span> INDEPENDENT TECHNOLOGY COMPANY</div>
      <div className="hero-grid">
        <div><h1>Building<br/><em>what comes</em><br/>next.</h1></div>
        <div className="hero-side"><div className="orb"><div className="orb-core"></div><span>W</span></div><p>We build technology for a world that never stands still — creating useful AI, digital products, and experiences shaped around people.</p><a className="text-link" href="#about">Discover WAFFLZOR <ArrowUpRight size={17}/></a></div>
      </div>
      <div className="hero-bottom"><span>01 — A DIFFERENT KIND OF TECHNOLOGY COMPANY</span><span>INDEPENDENT BY DESIGN · GLOBAL BY AMBITION</span></div>
    </section>

    <section className="intro wrap" id="about"><div className="section-label">01 / WHO WE ARE</div><div><h2>Curiosity is where<br/>the future <em>begins.</em></h2><div className="intro-bottom"><p>WAFFLZOR is an independent global technology company focused on building AI and innovative digital experiences. We bring ideas to life through thoughtful engineering, careful research, and a belief that technology should make life better.</p><a className="text-link" href="#technology">Our approach <ArrowUpRight size={17}/></a></div></div></section>

    <section className="values"><div className="wrap values-inner"><div className="section-label">02 / OUR PRINCIPLES</div><div className="value-grid">
      <article><span>01</span><Sparkles/><h3>Thoughtful<br/>innovation.</h3><p>We look beyond what exists to explore what could be possible.</p></article>
      <article><span>02</span><ShieldCheck/><h3>People-first<br/>technology.</h3><p>Useful, responsible experiences should earn people's trust.</p></article>
      <article><span>03</span><Layers3/><h3>Built to<br/>evolve.</h3><p>We learn, experiment, and improve with every step forward.</p></article>
    </div></div></section>

    <section className="products wrap" id="products"><div className="section-label">03 / OUR PRODUCTS</div><div className="products-head"><h2>A growing world<br/>of <em>possibilities.</em></h2><p>We create products that turn ambitious ideas into practical experiences.</p></div><div className="product-grid">{products.map((p,i)=><article className={'product-card card-'+i} key={p.name}><div className="card-top"><span>0{i+1}</span><span className="status">{p.status}</span></div><div className="product-mark">{i===0?'C':'+'}</div><div><div className="product-type">{p.type}</div><h3>{p.name}</h3><p>{p.copy}</p></div><a href="#contact" aria-label={'Learn about '+p.name}><ArrowUpRight/></a></article>)}</div></section>

    <section className="tech" id="technology"><div className="wrap tech-inner"><div className="section-label">04 / TECHNOLOGY & RESEARCH</div><div><h2>Make the complex<br/><em>meaningful.</em></h2><p>Our work spans artificial intelligence, software and application development, web technologies, digital platforms, and research. We combine experimentation with practical thinking to build for the long term.</p><div className="tags"><span>Artificial intelligence</span><span>Software</span><span>Digital platforms</span><span>Research & development</span></div></div></div></section>

    <section className="trust wrap" id="research"><div className="section-label">05 / TRUST & RESPONSIBILITY</div><div className="trust-content"><h2>Progress means<br/><em>being responsible.</em></h2><p>Security, privacy, and user safety belong at the centre of good technology. They guide the way we think about the products we build and the experiences we put into the world.</p><div className="trust-note"><ShieldCheck/><span>Security-minded by principle. Always learning, always improving.</span></div></div></section>

    <section className="careers wrap" id="careers"><div className="section-label">06 / CAREERS</div><div><h2>Good ideas are<br/>built <em>together.</em></h2><p>We're interested in curious people who care about making useful things. As WAFFLZOR grows, new opportunities will appear here.</p><a className="text-link" href="mailto:wafflzor@gmail.com?subject=Careers%20at%20WAFFLZOR">Introduce yourself <ArrowUpRight size={17}/></a></div></section>

    <section className="contact" id="contact"><div className="wrap contact-inner"><div className="section-label">07 / GET IN TOUCH</div><div><h2>Have something<br/><em>in mind?</em></h2><p>For general enquiries, business conversations, and partnerships, we'd be glad to hear from you.</p><a className="contact-email" href="mailto:wafflzor@gmail.com">wafflzor@gmail.com <ArrowUpRight/></a></div></div></section>

    <footer className="footer wrap"><div className="footer-top"><a className="brand" href="#home"><img src="/wafflzor-logo.png" onError={e=>e.currentTarget.style.display='none'} alt=""/><span>WAFFLZOR</span></a><p>Building what comes next.</p><a className="back-top" href="#home">Back to top ↑</a></div><div className="footer-links"><div><b>Company</b><a href="#about">About</a><a href="#careers">Careers</a><a href="#contact">Contact</a></div><div><b>Explore</b><a href="#products">Products</a><a href="#technology">Technology</a><a href="#research">Research</a></div><div><b>Connect</b><a href="https://www.instagram.com/wafflzor?fqnt=Zm8xa3BzeDQ0aHB5" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.threads.com/@wafflzor" target="_blank" rel="noreferrer">Threads ↗</a><a href="https://youtube.com/@wafflzor_ai?si=BNBGxSqBibbkdkac" target="_blank" rel="noreferrer">YouTube ↗</a><a href="mailto:wafflzor@gmail.com">Email ↗</a></div><div><b>Legal</b><a href="#privacy">Privacy</a><a href="#terms">Terms</a></div></div><div className="copyright"><span>© {new Date().getFullYear()} WAFFLZOR. All rights reserved.</span><span>Independent technology company.</span></div></footer>
  </main>
}
createRoot(document.getElementById('root')).render(<App/>)
