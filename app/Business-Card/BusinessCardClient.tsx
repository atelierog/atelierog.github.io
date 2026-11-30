"use client";
import { useState } from "react";

export default function BusinessCardClient() {
  const [notice,setNotice]=useState("");
  const url="https://atelierog.co.in/Business-Card/";
  async function share(){
    const data={title:"Rahul Kumar | Atelier OG",text:"Founder & Director · Atelier OG",url};
    try{
      if(navigator.share){await navigator.share(data);}
      else{await navigator.clipboard.writeText(url);setNotice("Profile link copied");}
    }catch(e){if(e instanceof Error && e.name!=="AbortError") setNotice("Unable to share right now");}
  }
  async function copyEmail(){
    try{await navigator.clipboard.writeText("atelierog.co@gmail.com");setNotice("Email address copied");}
    catch{setNotice("Copy unavailable on this browser");}
  }
  return <main className="bc-shell">
    <article className="bc-card">
      <div className="bc-top"><span>ATELIER OG</span><span>BUSINESS SOLUTIONS · INDIA</span></div>
      <header className="bc-hero">
        <img className="bc-logo" src="/Business-Card/aog-logo.jpg" alt="Atelier OG silver AoG logo"/>
        <div className="bc-eyebrow">FOUNDER PROFILE</div>
        <h1>Rahul Kumar</h1>
        <p className="bc-role">FOUNDER &amp; DIRECTOR</p>
        <p className="bc-intro">Turning business ideas into thoughtful design, useful digital tools, organised data and practical automation.</p>
        <div className="bc-actions">
          <a className="bc-btn bc-primary" href="https://wa.me/918709523430?text=Hello%20Rahul%2C%20I%27d%20like%20to%20discuss%20Atelier%20OG." target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="bc-btn" href="tel:+918709523430">Call</a>
          <a className="bc-btn" href="mailto:atelierog.co@gmail.com">Email</a>
          <a className="bc-btn" href="https://atelierog.co.in" target="_blank" rel="noreferrer">Website</a>
        </div>
      </header>
      <section className="bc-section">
        <div className="bc-section-title"><h2>WHAT WE DO</h2><span>DESIGN · DIGITAL · DATA · AUTOMATION</span></div>
        <div className="bc-services">
          <div className="bc-service"><b>Creative Design</b><p>Business creatives, posters, promotional designs and brand visuals.</p></div>
          <div className="bc-service"><b>Excel &amp; Data</b><p>Reports, dashboards, trackers and structured data workflows.</p></div>
          <div className="bc-service"><b>Digital Tools</b><p>Useful websites, digital forms, menus and business utilities.</p></div>
          <div className="bc-service"><b>Business Automation</b><p>Practical workflow improvements that reduce repetitive work.</p></div>
          <div className="bc-service bc-service-wide"><b>AI-Powered Google Review Service</b><p>Thoughtful review-request experiences that help businesses make it easier for customers to share genuine feedback.</p></div>
        </div>
      </section>
      <section className="bc-section">
        <div className="bc-section-title"><h2>ABOUT ATELIER OG</h2><span>BUILT AROUND YOUR IDEA</span></div>
        <p className="bc-about">Atelier OG is a digital solutions studio helping businesses present themselves better, organise their information and improve everyday operations through design, digital products, data and automation.</p>
      </section>
      <section className="bc-section">
        <div className="bc-section-title"><h2>CONNECT</h2><span>LET'S BUILD SOMETHING USEFUL</span></div>
        <div className="bc-contact">
          <div><label>PHONE / WHATSAPP</label><a href="tel:+918709523430">+91 87095 23430</a></div>
          <div><label>BUSINESS EMAIL</label><a href="mailto:atelierog.co@gmail.com">atelierog.co@gmail.com</a></div>
          <div><label>LOCATION</label><span>Jamshedpur, Jharkhand, India</span></div>
          <div><label>WEBSITE</label><a href="https://atelierog.co.in">atelierog.co.in</a></div>
        </div>
        <div className="bc-actions bc-bottom-actions">
          <a className="bc-btn bc-primary" href="/Business-Card/rahul-kumar.vcf" download="Rahul-Kumar-Atelier-OG.vcf">Save Contact</a>
          <button className="bc-btn" type="button" onClick={share}>Share Profile</button>
          <button className="bc-btn" type="button" onClick={copyEmail}>Copy Email</button>
        </div>
        <p className="bc-notice" aria-live="polite">{notice}</p>
      </section>
      <footer className="bc-footer"><span>ATELIER OG</span><span>JAMSHEDPUR · INDIA</span></footer>
    </article>
    <style jsx>{`
      .bc-shell{min-height:100vh;padding:34px 16px 56px;background:radial-gradient(ellipse at 50% -10%,#343a42 0,#15181d 38%,#08090b 78%);color:#f5f6f7;font-family:Montserrat,Arial,sans-serif}
      .bc-card{width:min(100%,720px);margin:0 auto;overflow:hidden;border:1px solid #59616b;border-radius:20px;background:linear-gradient(145deg,#171a1f,#090a0c 70%);box-shadow:0 28px 90px #0009}
      .bc-top,.bc-footer{display:flex;justify-content:space-between;gap:12px;padding:17px 24px;border-bottom:1px solid #343a42;color:#aeb3ba;font-size:9px;letter-spacing:2px}
      .bc-hero{text-align:center;padding:36px 28px 32px}
      .bc-logo{display:block;width:min(100%,450px);height:auto;margin:0 auto 25px;border-radius:7px}
      .bc-eyebrow{color:#aeb3ba;font-size:10px;letter-spacing:4px;font-weight:700}
      h1{margin:15px 0 8px;font-size:clamp(36px,8vw,54px);line-height:1.05;letter-spacing:-1.8px;font-weight:800}
      .bc-role{margin:0;color:#c0c5cc;font-size:11px;letter-spacing:3px;font-weight:600}
      .bc-intro{max-width:510px;margin:20px auto 0;color:#c2c7ce;font-size:14px;line-height:1.85}
      .bc-actions{display:flex;justify-content:center;flex-wrap:wrap;gap:9px;margin-top:25px}
      .bc-btn{display:inline-flex;align-items:center;justify-content:center;min-height:45px;padding:0 18px;border:1px solid #626a75;border-radius:5px;background:transparent;color:#f4f5f6;font:700 10px Montserrat,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;cursor:pointer;transition:background .18s,border-color .18s}
      .bc-btn:hover{background:#272c33;border-color:#d4d8dd}
      .bc-primary{background:#f0f2f4;border-color:#f0f2f4;color:#111317}
      .bc-primary:hover{background:#cbd0d6}
      .bc-section{padding:26px 28px;border-top:1px solid #343a42}
      .bc-section-title{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:17px}
      .bc-section-title h2{margin:0;font-size:11px;letter-spacing:2.5px}
      .bc-section-title span{color:#9299a2;font-size:9px;letter-spacing:1px;text-align:right}
      .bc-services{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .bc-service{padding:16px;border:1px solid #363c44;border-radius:7px;background:linear-gradient(145deg,#1a1e23,#101216)}
      .bc-service b{font-size:12px}
      .bc-service p{margin:8px 0 0;color:#b5bbc3;font-size:11px;line-height:1.75}
      .bc-service-wide{grid-column:1/-1}
      .bc-about{margin:0;color:#c0c6ce;font-size:13px;line-height:1.9}
      .bc-contact{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .bc-contact>div{min-width:0;padding:14px;border:1px solid #363c44;border-radius:7px;background:#101216}
      .bc-contact label{display:block;margin-bottom:8px;color:#9299a2;font-size:9px;letter-spacing:1.8px}
      .bc-contact a,.bc-contact span{color:#f1f2f4;font-size:12px;line-height:1.6;overflow-wrap:anywhere}
      .bc-notice{min-height:16px;margin:12px 0 0;text-align:center;color:#aeb3ba;font-size:11px}
      .bc-footer{border-top:1px solid #343a42;border-bottom:0;color:#9299a2}
      @media(max-width:520px){.bc-shell{padding:12px 8px 28px}.bc-hero{padding:25px 16px}.bc-section{padding:22px 16px}.bc-top,.bc-footer{padding:15px 16px;font-size:8px}.bc-services,.bc-contact{grid-template-columns:1fr}.bc-service-wide{grid-column:auto}.bc-section-title span{max-width:48%;font-size:8px}.bc-btn{flex:1 1 calc(50% - 8px);padding:0 8px;font-size:9px}}
      @media(prefers-reduced-motion:reduce){.bc-btn{transition:none}}
    `}</style>
  </main>;
}