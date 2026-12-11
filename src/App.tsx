import { useState, type FormEvent } from "react";

const services = [
  { n:"01", title:"Design", desc:"Clear, considered visual communication that helps your business make a stronger first impression.", items:["Brand & marketing creatives","Presentations & business documents","Menus, catalogues & invitations"] },
  { n:"02", title:"Excel & Data", desc:"Turn scattered information into organised systems, useful reports and better decisions.", items:["Excel systems & trackers","Dashboards & reporting","Data cleanup & organisation"] },
  { n:"03", title:"Digital Tools", desc:"Practical digital experiences that make it easier to present, manage and connect your business.", items:["Digital menus & catalogues","QR-based experiences","Business websites & digital profiles"] },
  { n:"04", title:"Business Automation", desc:"Reduce repetitive work and connect everyday business processes with thoughtful automation.", items:["Workflow automation","Process improvement","Connected business tools"] },
];
const products = [
  { n:"01", name:"Digital Menu", type:"CUSTOMER EXPERIENCE", desc:"A mobile-friendly menu and catalogue experience that helps restaurants present their offerings clearly.", status:"In development", icon:"↗" },
  { n:"02", name:"QR Management", type:"CUSTOMER ENGAGEMENT", desc:"QR-led touchpoints designed to make customer interactions and feedback workflows simpler.", status:"In development", icon:"⌗" },
  { n:"03", name:"Business OS", type:"BUSINESS OPERATIONS", desc:"A growing direction for connected tools that help businesses manage everyday operations.", status:"Product direction", icon:"▦" },
];
const industries = [
  ["Restaurants & hospitality","Menus, catalogues and customer-facing digital experiences."],
  ["Retail & commerce","Presentations, reporting and practical operational tools."],
  ["Service businesses","Enquiry journeys, digital profiles and workflow improvements."],
  ["Startups & growing teams","Flexible design, data and digital foundations as you scale."],
];
const projects = [
  {name:"Invitation Card",type:"DIGITAL EXPERIENCE",desc:"A browser-based invitation creation experience.",url:"https://atelierog.github.io/Invitation_Card/",cta:"View live project"},
  {name:"Digital Menu System",type:"PRODUCT DEVELOPMENT",desc:"A mobile-first menu and catalogue system for restaurants.",url:"https://github.com/atelierog/atelier-og-digital-menu",cta:"View project repository"},
  {name:"Gym Manager",type:"BUSINESS SOFTWARE",desc:"A mobile-first business management product in development.",url:"https://github.com/atelierog/gym-management-system",cta:"View project repository"},
];
const steps = [
  ["01","Discover","Understand your business, goals and the problem to solve."],
  ["02","Plan","Agree on scope, priorities and the right approach."],
  ["03","Create","Design and build a practical solution around your needs."],
  ["04","Deliver","Review, refine and hand over a solution ready to use."],
];
const email = "atelierog@gmail.com";
const Arrow = () => <span className="arrow" aria-hidden="true">↗</span>;

export default function App() {
  const [menuOpen,setMenuOpen] = useState(false);
  const [form,setForm] = useState({name:"",email:"",business:"",message:""});
  const closeMenu = () => setMenuOpen(false);
  function submitEnquiry(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent("Project enquiry — Atelier OG");
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nBusiness: ${form.business || "Not specified"}\n\nProject details:\n${form.message}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }
  return <>
    <header className="header">
      <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Atelier OG home"><span className="wordmark-symbol">A<span>O</span>G</span><span className="wordmark-name">ATELIER OG</span></a>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation"><span/><span/></button>
      <nav className={menuOpen?"nav nav-open":"nav"} aria-label="Main navigation">
        {[["About","#about"],["Services","#services"],["Products","#products"],["Industries","#industries"],["Work","#work"]].map(([label,href])=><a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Start a project <Arrow/></a>
      </nav>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="hero-grid" aria-hidden="true"/><div className="hero-orbit orbit-a" aria-hidden="true"/><div className="hero-orbit orbit-b" aria-hidden="true"/>
        <div className="hero-content">
          <p className="eyebrow"><span/> DIGITAL SOLUTIONS · SOFTWARE PRODUCTS</p>
          <h1>Digital solutions.<br/><span>Smarter businesses.</span></h1>
          <p className="hero-copy">We help businesses look better, work smarter and move forward with thoughtful design, useful technology and practical digital systems.</p>
          <div className="hero-actions"><a className="button button-light" href="#services">Explore services <Arrow/></a><a className="button button-quiet" href="#products">Discover products <span>↓</span></a></div>
          <div className="hero-footnote"><span>INDEPENDENT DIGITAL STUDIO</span><span>BUILT AROUND YOUR BUSINESS</span></div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="art-ring ring-one"/><div className="art-ring ring-two"/><div className="art-ring ring-three"/><div className="art-core"><span>AO</span><i>G</i></div><div className="art-label label-top">IDEAS → EXECUTION</div><div className="art-label label-bottom">DESIGN / DATA / DIGITAL</div></div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>
      <section className="intro section-wrap" id="about">
        <div className="section-kicker">01 / ABOUT ATELIER OG</div>
        <div className="intro-layout"><h2>Good ideas deserve<br/><em>better execution.</em></h2><div className="intro-copy"><p>Atelier OG is a digital solutions studio and software product company. We bring creative thinking and practical technology together to help businesses solve real problems.</p><p>From a sharper brand presentation to a more organised workflow, we focus on making digital work useful, accessible and easier to manage.</p><a className="text-link" href="#contact">Tell us what you're building <Arrow/></a></div></div>
        <div className="principles"><div><span>01</span><strong>Thoughtful by design</strong><small>Clarity before complexity.</small></div><div><span>02</span><strong>Practical by nature</strong><small>Useful solutions, built to work.</small></div><div><span>03</span><strong>Built for progress</strong><small>Ready to evolve with you.</small></div></div>
      </section>
      <section className="services section-wrap" id="services">
        <div className="section-kicker">02 / WHAT WE DO <span>OUR SERVICES</span></div>
        <div className="section-heading"><h2>Everything starts<br/>with <em>the right solution.</em></h2><p>Choose a service or bring us a challenge that needs more than one. We'll shape the right approach around your goals.</p></div>
        <div className="service-grid">{services.map(s=><article className="service-card" key={s.n}><div className="card-top"><span>{s.n}</span><Arrow/></div><h3>{s.title}</h3><p>{s.desc}</p><ul>{s.items.map(i=><li key={i}>{i}</li>)}</ul><a href="#contact" className="card-link">Discuss this service <Arrow/></a></article>)}</div>
      </section>
      <section className="products section-wrap" id="products">
        <div className="section-kicker">03 / WHAT WE BUILD <span>OUR PRODUCTS</span></div>
        <div className="section-heading product-heading"><h2>Tools for the way<br/><em>business works.</em></h2><p>Alongside client services, we're developing focused digital products that make everyday business tasks simpler.</p></div>
        <div className="product-list">{products.map(p=><article className="product-row" key={p.n}><span className="product-number">{p.n}</span><div className="product-icon">{p.icon}</div><div className="product-info"><span className="eyebrow">{p.type}</span><h3>{p.name}</h3><p>{p.desc}</p></div><div className="product-status"><span className="status-dot"/>{p.status}</div><a href="#contact" className="round-link" aria-label={`Enquire about ${p.name}`}><Arrow/></a></article>)}</div>
        <p className="product-note">Product availability and features will be announced as each solution is ready for release.</p>
      </section>
      <section className="industries section-wrap" id="industries">
        <div className="section-kicker">04 / WHO WE WORK WITH <span>INDUSTRIES</span></div>
        <div className="industry-layout"><h2>Different businesses.<br/><em>Shared ambition.</em></h2><div className="industry-grid">{industries.map(([title,desc],i)=><article className="industry-card" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></div>
      </section>
      <section className="work section-wrap" id="work">
        <div className="section-kicker">05 / SELECTED PROJECTS <span>OUR WORK</span></div>
        <div className="section-heading"><h2>Ideas taking<br/><em>real-world shape.</em></h2><p>A selection of digital experiences and product work from the Atelier OG ecosystem.</p></div>
        <div className="work-grid">{projects.map((p,i)=><article className="work-card" key={p.name}><div className={`work-visual work-visual-${i+1}`}><span>{["INVITATION","DIGITAL MENU","BUSINESS OS"][i]}</span><b>AO<span>G</span></b></div><div className="work-meta"><span>{p.type}</span><Arrow/></div><h3>{p.name}</h3><p>{p.desc}</p><a href={p.url} target="_blank" rel="noreferrer">{p.cta} <Arrow/></a></article>)}</div>
      </section>
      <section className="process section-wrap">
        <div className="section-kicker">06 / HOW WE WORK <span>OUR PROCESS</span></div>
        <div className="section-heading process-heading"><h2>Simple process.<br/><em>Thoughtful outcomes.</em></h2><p>Good work comes from understanding the need, agreeing on the direction and staying close to the details.</p></div>
        <div className="process-grid">{steps.map(([n,title,desc])=><article key={n}><span>{n}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
      </section>
      <section className="contact section-wrap" id="contact">
        <div className="contact-copy"><div className="section-kicker">07 / LET'S TALK</div><h2>Have an idea?<br/><em>Let's make it work.</em></h2><p>Tell us a little about your business and what you'd like to improve, create or build. We'll take it from there.</p><a className="contact-email" href={`mailto:${email}`}>{email} <Arrow/></a><span className="contact-note">PROJECT ENQUIRIES · COLLABORATIONS · PRODUCT INTEREST</span></div>
        <form className="contact-form" onSubmit={submitEnquiry}>
          <label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="How should we address you?"/></label>
          <label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@company.com"/></label>
          <label>Business / organisation <span>OPTIONAL</span><input value={form.business} onChange={e=>setForm({...form,business:e.target.value})} placeholder="Your business name"/></label>
          <label>What would you like to work on?<textarea required rows={4} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Share a little about your idea or challenge..."/></label>
          <button className="button button-light" type="submit">Prepare enquiry <Arrow/></button>
          <small>Your email app will open with your enquiry details ready to send. Nothing is stored on this website.</small>
        </form>
      </section>
    </main>
    <footer className="footer"><a className="wordmark footer-brand" href="#home"><span className="wordmark-symbol">A<span>O</span>G</span><span className="wordmark-name">ATELIER OG</span></a><p>Digital Solutions. Smarter Businesses.</p><span>© {new Date().getFullYear()} ATELIER OG. ALL RIGHTS RESERVED.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </>;
}
