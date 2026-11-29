import { AboutSection, ApproachSection, ContactSection, ProductsSection, ServicesSection, SiteFooter } from "../components/sections";

function Header(){return <header className="header"><a className="brand" href="#top" aria-label="Atelier OG home"><span className="brand-mark">A<span>.</span></span><span className="brand-name">ATELIER <b>OG</b></span></a><nav className="nav"><a href="#studio">Studio</a><a href="#capabilities">Capabilities</a><a href="#products">Products</a><a href="#approach">Approach</a></nav><a className="header-cta" href="#contact">Start a project <span>↗</span></a><details className="mobile-menu"><summary aria-label="Toggle navigation" aria-controls="mobile-navigation"><i></i><i></i></summary><nav id="mobile-navigation" aria-label="Mobile navigation"><a href="#studio">Studio</a><a href="#capabilities">Capabilities</a><a href="#products">Products</a><a href="#approach">Approach</a><a href="#contact">Contact</a></nav></details></header>}
function Hero(){return <section className="hero" id="top"><div className="hero-grain"/><div className="hero-inner"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> INDEPENDENT DIGITAL & TECHNOLOGY STUDIO <span className="eyebrow-index">01 — 06</span></div><h1>Ideas into<br/><em>intelligent</em><br/>experiences<span className="title-period">.</span></h1><p className="hero-lede">We bring design, digital products and business systems together to make everyday work simpler — and what comes next possible.</p><div className="hero-actions"><a className="button-dark" href="#capabilities">Explore our capabilities <span>↗</span></a><a className="under-link" href="#products">Discover our products <span>↓</span></a></div><div className="hero-proof"><span>JAMSHEDPUR, INDIA</span><span className="proof-line"/><span>DESIGN · DIGITAL · DATA · AUTOMATION</span></div></div><div className="hero-stage"><div className="stage-top"><span>ATELIER OG</span><span>FORM / FUNCTION / FUTURE</span></div><div className="stage-art" role="img" aria-label="Abstract platinum and graphite architectural composition"><div className="stage-halo"/><div className="stage-plane plane-back"/><div className="stage-column column-left"/><div className="stage-column column-right"/><div className="stage-arc"/><div className="stage-glass"/><div className="stage-core"><span>OG</span></div><div className="stage-orbit orbit-one"/><div className="stage-orbit orbit-two"/></div><div className="stage-bottom"><span>STUDY Nº 001</span><span>PLATINUM / GRAPHITE</span><span>SCROLL TO EXPLORE ↓</span></div></div></div><div className="hero-index"><span>INDEPENDENT BY DESIGN</span><span>EST. 2026</span></div></section>}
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
