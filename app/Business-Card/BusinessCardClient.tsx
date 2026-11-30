"use client";
import { useState } from "react";

export default function BusinessCardClient() {
  const [notice,setNotice]=useState("");
  const profileUrl="https://atelierog.co.in/Business-Card/";
  async function share(){
    try {
      if(navigator.share) await navigator.share({title:"Rahul Kumar | Atelier OG",text:"Founder & Director · Atelier OG",url:profileUrl});
      else {await navigator.clipboard.writeText(profileUrl);setNotice("Card link copied");}
    } catch(e) {if(e instanceof Error && e.name!=="AbortError")setNotice("Sharing unavailable");}
  }
  return <main className="bc-page">
    <article className="bc-card">
      <link rel="preload" as="image" href="/Business-Card/aog-logo.jpg?v=2" fetchPriority="high" />
      <div className="bc-brand"><img src="/Business-Card/aog-logo.jpg?v=2" alt="Atelier OG official logo" fetchPriority="high" loading="eager" decoding="sync" width="300" height="190" /></div>
      <div className="bc-rule"/>
      <p className="bc-kicker">DIGITAL BUSINESS CARD</p>
      <h1>Rahul Kumar</h1>
      <p className="bc-title">FOUNDER &amp; DIRECTOR</p>
      <p className="bc-company">ATELIER OG</p>
      <p className="bc-tagline">Design · Digital · Data · Automation</p>
      <div className="bc-rule bc-rule-short"/>
      <div className="bc-actions">
        <a className="bc-action bc-main" href="https://wa.me/918709523430">WhatsApp</a>
        <a className="bc-action" href="tel:+918709523430">Call</a>
        <a className="bc-action" href="mailto:atelierog.co@gmail.com">Email</a>
        <a className="bc-action" href="https://atelierog.co.in" target="_blank" rel="noreferrer">Website</a>
      </div>
      <a className="bc-save" href="/Business-Card/rahul-kumar.vcf" download="Rahul-Kumar-Atelier-OG.vcf">＋ &nbsp; SAVE CONTACT</a>
      <button className="bc-share" type="button" onClick={share}>SHARE DIGITAL CARD ↗</button>
      <p className="bc-notice" aria-live="polite">{notice}</p>
      <footer>JAMSHEDPUR · INDIA</footer>
    </article>
  <style jsx>{`
    .bc-page{min-height:100svh;display:grid;place-items:center;padding:24px 14px;background:radial-gradient(ellipse at 50% 0%,#343a42 0%,#171a1f 42%,#08090b 100%);color:#f5f5f5;font-family:Arial,Helvetica,sans-serif}
    .bc-card{width:min(100%,430px);padding:30px 28px 22px;text-align:center;border:1px solid #68717b;border-radius:13px;background:linear-gradient(155deg,#20242a 0%,#111419 52%,#090b0e 100%);box-shadow:0 24px 75px #0009}
    .bc-brand{width:100%;max-width:300px;height:190px;margin:0 auto 20px;display:grid;place-items:center;overflow:hidden;border:1px solid #59616b;border-radius:8px;background:#08090b}.bc-brand img{display:block;width:100%;height:100%;object-fit:contain;object-position:center;mix-blend-mode:normal;opacity:1}
    .bc-rule{height:1px;background:linear-gradient(90deg,transparent,#858d97,transparent);margin:0 auto 21px}
    .bc-rule-short{width:72%;margin:24px auto}
    .bc-kicker{margin:0 0 13px;color:#aeb5bd;font-size:9px;letter-spacing:3px;font-weight:700}
    h1{margin:0;font-size:clamp(32px,9vw,42px);letter-spacing:-1.5px;font-weight:700}
    .bc-title{margin:9px 0 0;color:#d1d5da;font-size:10px;letter-spacing:2.6px;font-weight:700}
    .bc-company{margin:20px 0 0;color:#f0f1f2;font-size:13px;letter-spacing:4px;font-weight:700}
    .bc-tagline{margin:8px 0 0;color:#aeb5bd;font-size:11px;letter-spacing:.5px}
    .bc-actions{display:grid;grid-template-columns:1fr 1fr;gap:9px}
    .bc-action{min-height:43px;display:grid;place-items:center;border:1px solid #626b75;border-radius:5px;color:#f4f5f6;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase}
    .bc-action:hover,.bc-save:hover,.bc-share:hover{background:#333a43}
    .bc-main{background:#eceff2;color:#111419;border-color:#eceff2}
    .bc-main:hover{background:#cbd1d7}
    .bc-save{display:flex;align-items:center;justify-content:center;min-height:44px;margin-top:12px;border:1px solid #aab1b9;border-radius:5px;color:#f3f4f5;font-size:10px;font-weight:700;letter-spacing:1.4px}
    .bc-share{margin-top:12px;padding:9px;border:0;background:transparent;color:#aeb5bd;font-size:9px;letter-spacing:1.5px;cursor:pointer}
    .bc-notice{min-height:14px;margin:3px 0 0;color:#c5cbd2;font-size:10px}
    footer{margin-top:15px;color:#8d959e;font-size:8px;letter-spacing:2.5px}
    @media(max-width:380px){.bc-card{padding:24px 19px 18px}.bc-brand{max-width:260px;height:160px}}
  `}</style>
  </main>;
}