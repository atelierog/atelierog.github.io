import { AboutSection, ApproachSection, ContactSection, PortfolioSection, ProductsSection, ServicesSection, SiteFooter } from "../components/sections";

function Header(){return <header className="header"><a className="brand" href="#top" aria-label="Atelier OG home"><img src="/atelier-og-logo.webp" alt="Atelier OG — Design, Digital, Data, Automation"/></a><nav className="nav"><a href="#studio">Studio</a><a href="#capabilities">Services</a><a href="#work">Our work</a><a href="#products">Products</a></nav><a className="header-cta" href="#contact">Discuss a project <span>↗</span></a><details className="mobile-menu"><summary aria-label="Toggle navigation" aria-controls="mobile-navigation"><i></i><i></i></summary><nav id="mobile-navigation" aria-label="Mobile navigation"><a href="#studio">Studio</a><a href="#capabilities">Services</a><a href="#work">Our work</a><a href="#products">Products</a><a href="#contact">Contact</a></nav></details></header>}
function Hero(){return <section className="hero hero-photo" id="top"><img className="hero-photo-img" src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=85" alt="A contemporary creative studio workspace with collaborative desks and natural light" fetchPriority="high"/><div className="hero-photo-shade"/><div className="hero-inner"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> DESIGN · DIGITAL · DATA · AUTOMATION <span className="eyebrow-index">JAMSHEDPUR / INDIA</span></div><h1>We make business<br/><em>work better.</em></h1><p className="hero-lede">From standout designs and powerful Excel master files to smart forms, websites and AI-powered customer experiences — Atelier OG turns everyday business needs into practical digital solutions.</p><div className="hero-actions"><a className="button-dark" href="#capabilities">Explore our services <span>↗</span></a><a className="under-link" href="#work">See what we create <span>↓</span></a></div><div className="hero-proof"><span>DESIGNED FOR REAL BUSINESS NEEDS</span><span className="proof-line"/><span>BUILT WITH PURPOSE</span></div></div><div className="hero-photo-note"><span>ATELIER OG</span><span>THOUGHTFUL DESIGN. PRACTICAL TECHNOLOGY.</span></div></div><div className="hero-index"><span>INDEPENDENT DIGITAL SOLUTIONS STUDIO</span><span>EST. 2026</span></div></section>}(){return <section className="hero" id="top"><div className="hero-grain"/><div className="hero-inner"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> INDEPENDENT DIGITAL & TECHNOLOGY STUDIO <span className="eyebrow-index">01 — 06</span></div><h1>Ideas into<br/><em>intelligent</em><br/>experiences<span className="title-period">.</span></h1><p className="hero-lede">We bring design, digital products and business systems together to make everyday work simpler — and what comes next possible.</p><div className="hero-actions"><a className="button-dark" href="#capabilities">Explore our capabilities <span>↗</span></a><a className="under-link" href="#products">Discover our products <span>↓</span></a></div><div className="hero-proof"><span>JAMSHEDPUR, INDIA</span><span className="proof-line"/><span>DESIGN · DIGITAL · DATA · AUTOMATION</span></div></div><div className="hero-stage"><div className="stage-top"><span>ATELIER OG</span><span>FORM / FUNCTION / FUTURE</span></div><div className="stage-art" role="img" aria-label="Abstract platinum and graphite architectural composition"><div className="stage-halo"/><div className="stage-plane plane-back"/><div className="stage-column column-left"/><div className="stage-column column-right"/><div className="stage-arc"/><div className="stage-glass"/><div className="stage-core"><span>OG</span></div><div className="stage-orbit orbit-one"/><div className="stage-orbit orbit-two"/></div><div className="stage-bottom"><span>STUDY Nº 001</span><span>PLATINUM / GRAPHITE</span><span>SCROLL TO EXPLORE ↓</span></div></div></div><div className="hero-index"><span>INDEPENDENT BY DESIGN</span><span>EST. 2026</span></div></section>}
function Marquee(){return <div className="marquee" aria-label="Our disciplines"><div className="marquee-track"><span>STRATEGY</span><i>✳</i><span>DESIGN</span><i>✳</i><span>TECHNOLOGY</span><i>✳</i><span>INTELLIGENCE</span><i>✳</i><span>AUTOMATION</span><i>✳</i><span>STRATEGY</span><i>✳</i><span>DESIGN</span><i>✳</i><span>TECHNOLOGY</span><i>✳</i><span>INTELLIGENCE</span><i>✳</i><span>AUTOMATION</span><i>✳</i></div></div>}
function StudioIntro(){return <section className="studio section-pad" id="studio"><div className="section-label"><span>02 / THE STUDIO</span><span>THOUGHTFUL BY NATURE. TECHNICAL BY DESIGN.</span></div><div className="studio-grid"><h2>We make the complex<br/>feel <em>considered.</em></h2><div className="studio-copy"><p>Atelier OG is an independent technology studio working at the intersection of design, digital tools and business operations.</p><p>We help businesses communicate clearly, organise information and build better ways of working — through thoughtful design and practical technology.</p><a className="text-arrow" href="#approach">A little about how we think <span>↗</span></a></div></div><div className="studio-statline"><div><b>01</b><span>Understand the real problem</span></div><div><b>02</b><span>Design the useful solution</span></div><div><b>03</b><span>Build for everyday use</span></div></div></section>}
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Atelier OG",
  url: "https://atelierog.co.in",
  description: "An independent technology studio offering design, Excel and data support, digital tools and business automation.",
  email: "atelierog.co@gmail.com",
  foundingDate: "2026",
  founder: { "@type": "Person", name: "Rahul Kumar" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jamshedpur",
    addressRegion: "Jharkhand",
    addressCountry: "IN"
  }
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Marquee />
        <StudioIntro />
        <ServicesSection />
        <ProductsSection />
        <ApproachSection />
        <AboutSection />
        <ContactSection />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
      </main>
      <SiteFooter />
    </>
  );
}
