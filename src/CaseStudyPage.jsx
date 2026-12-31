import React from "react";
import "./case-study-page.css";

export default function CaseStudyPage({config,onBack}) {
  const c=config||{};
  const t=c.theme||{};
  const hero=c.hero||{};
  const nav=c.nav||{};
  return <main className="editable-case-page" style={{"--case-bg":t.background||"#101014","--case-text":t.text||"#f5f1f0","--case-accent":t.accent||"#d10a16","--case-muted":t.muted||"#aaa4a7"}}>
    <nav className="editable-case-nav"><button onClick={onBack}>← BACK TO SELECTED WORK</button><strong className="editable-case-brand">{nav.logo&&<img src={nav.logo} alt={(nav.brand||"Brand")+" logo"} onError={e=>{e.currentTarget.style.display="none";}}/>}<span>{nav.brand||"CASE STUDY"} <em>{nav.descriptor||""}</em></span></strong><span>{nav.label||"CASE STUDY"}</span></nav>
    <section className="editable-case-hero"><div><span className="editable-case-eyebrow">{hero.eyebrow}</span><h1>{hero.title}</h1><p>{hero.description}</p><div className="editable-case-meta"><span>AGENCY <b>{hero.agency}</b></span><span>MY ROLE <b>{hero.role}</b></span></div></div>{hero.image&&<div className="editable-case-hero-image"><img src={hero.image} alt={nav.brand||"Case study cover"}/></div>}</section>
    {(c.sections||[]).map((section,i)=><section className="editable-case-section" key={section.id||i}><div className="editable-case-section-head"><span>{section.eyebrow}</span><h2>{section.title}</h2></div>{section.intro&&<p className="editable-case-intro">{section.intro}</p>}<div className="editable-case-blocks">{(section.blocks||[]).map((block,j)=><article key={block.id||j}><h3>{block.heading}</h3><p>{block.body}</p>{block.image&&<img src={block.image} alt={block.heading||"Case study visual"}/>}</article>)}</div></section>)}
    {(c.gallery||[]).length>0&&<section className="editable-case-gallery"><div className="editable-case-section-head"><span>CREATIVE GALLERY</span><h2>Selected work.</h2></div><div className="editable-case-gallery-grid">{c.gallery.map((item,i)=><article key={item.id||i}><div><img src={item.image} alt={item.title||"Campaign creative"} loading="lazy"/></div><h3>{item.title}</h3>{item.caption&&<p>{item.caption}</p>}</article>)}</div></section>}
    <section className="editable-case-closing"><span>{c.closing?.eyebrow}</span><h2>{c.closing?.title}</h2><p>{c.closing?.body}</p><button onClick={onBack}>{c.closing?.button||"BACK TO ALL SELECTED WORK"} ↗</button></section>
  </main>;
}
