/* Portfolio release refresh: independent client logo assets + branded SOLVAR and Alfarouk case studies. */
import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, ArrowRight, Menu, X, Instagram, Linkedin, Mail, MoveUpRight } from "lucide-react";
import "./index.css";
import Admin from "./Admin";
import CaseStudyPage from "./CaseStudyPage";
import { defaultCasePage } from "./casePageConfig";
import { supabase } from "./lib/supabase";
import { defaultPageContent, normalizePageContent } from "./defaultPageContent";

const projects = [
  { n: "01", name: "SOLVAR", type: "Automotive Care · Content Strategy", desc: "Building a clearer product story through benefit-led content and a consistent brand voice.", tags: ["Content Strategy", "Copywriting", "Account Management"], tone: "red" },
  { n: "02", name: "AL FAROUK", type: "Industrial Cooling · Brand Communication", desc: "Turning technical services into accessible communication that speaks to business needs.", tags: ["Communication Strategy", "Content Planning"], tone: "wine" },
  { n: "03", name: "BLACK & WHITE", type: "Consumer Products · Social Content", desc: "Creating product-focused content that connects features with everyday customer value.", tags: ["Content Direction", "Campaign Coordination"], tone: "plum" },
  { n: "04", name: "SOLID TRADE", type: "Healthcare Solutions · Marketing", desc: "Structuring communication for a specialised category with clarity, consistency and trust.", tags: ["Brand Communication", "Content Planning"], tone: "dark" }
];

const caseStudies = {
  SOLVAR: {
    category: "Automotive care · Consumer products",
    overview: "Creative campaign and content development for an automotive-care product range, making product benefits clear and relevant to everyday drivers.",
    challenge: "Communicate a broad car-care range without making the content feel like a repetitive product catalogue. Each post needed to connect a product feature with a recognisable driving or maintenance need.",
    strategy: "Developed a Formula 1-inspired campaign direction built around speed, precision and performance. The Pit Stop concept positioned SOLVAR as the care team that helps keep a car ready for changing road conditions.",
    execution: "Translated the campaign direction into benefit-led Arabic social content, product explainers and coordinated visual concepts. Supplied examples include the Master Bundle, Tire Shine, Hydro Shield Pro and Snow Foam Shampoo Wax.",
    role: "Account Manager & Marketing Specialist at NXTEP Digital Solutions — campaign concept development, strategic content planning, creative direction, marketing copy and coordination of campaign execution.",
    deliverables: ["F1 / Pit Stop campaign concept", "Arabic social media copywriting", "Product-benefit content", "Creative direction & execution coordination"]
  },
  "AL FAROUK": {
    category: "Industrial refrigeration · B2B",
    overview: "Marketing and content development for a company specialising in cold rooms, freezers and industrial cooling solutions.",
    challenge: "Make technical services and industrial products easier for business audiences to understand, while communicating the operational value behind the solutions.",
    strategy: "Organised communication around practical business problems: shipping delays, insulation quality, temperature stability, equipment efficiency and end-to-end project delivery.",
    execution: "Created structured Arabic content translating technical details into clear benefits. Supplied examples cover loading-dock solutions, sandwich panels, cold-room installations, project visualisation and the company's service scope.",
    role: "Account management and client communication, marketing strategy, content strategy and planning, creative concept development, copywriting, creative direction and execution coordination.",
    deliverables: ["B2B content direction", "Arabic technical-to-benefit copywriting", "Service and solution explainers", "Creative execution coordination"]
  },
  "BLACK & WHITE": {
    category: "Consumer products · Home appliances",
    overview: "Product communication and social content for Black & White Capital, presenting home and kitchen appliances through clear benefits, practical use cases and customer-facing offers.",
    challenge: "Make product content useful at a glance: customers need to understand what the product does, why it is different and what to do next.",
    strategy: "Use product-led messaging that translates specifications into everyday value, supported by clear offer details, warranty and return information where relevant.",
    execution: "Developed Arabic product captions and content angles for items including espresso machines, air fryers, stand mixers and drinkware. Messaging examples highlighted the two-year warranty, 14-day return policy and a direct enquiry prompt.",
    role: "Account management, client communication, content planning, Arabic copywriting and coordination of creative content at NXTEP Digital Solutions.",
    deliverables: ["Product-focused Arabic captions", "Benefit-led content angles", "Offer and policy communication", "Creative content coordination"]
  },
  "SOLID TRADE": {
    category: "Prosthetics · Healthcare solutions",
    overview: "Brand communication for a specialised prosthetics provider, helping audiences understand a focused healthcare category through clear and respectful messaging.",
    challenge: "Communicate a specialised product and service category in a way that is understandable, credible and centred on the needs of the people seeking solutions.",
    strategy: "Keep the communication focused on category clarity, practical information and trust, avoiding vague claims or unsupported promises.",
    execution: "Structured the brand's communication around prosthetics and healthcare solutions, with content planning and messaging designed to make the category and offering easier to understand.",
    role: "Account management, client communication, content strategy and planning, copywriting and creative execution coordination at NXTEP Digital Solutions.",
    deliverables: ["Category-focused brand messaging", "Content planning", "Arabic copywriting", "Creative execution coordination"]
  }
};

const clientNames = ["BLACK & WHITE", "CUC", "SOLID", "SOLVAR", "NXTEP", "INVACARE", "WAZIDI RESORT", "MMA DOOR", "ALFAROUK ALPHA Z", "H.I.T.H", "MAGICLEEN", "NEXT TRAVEL", "MR. SHINE", "BETCO", "SAFQAT", "QUEEN TOYA", "PARMA FOODS"];

const reveal = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .7, ease: [.22,1,.36,1] } } };
function App() {
  if (window.location.pathname.endsWith("/admin") || window.location.pathname.includes("/admin/")) return <Admin />;
  const [menu, setMenu] = React.useState(false);
  const [active, setActive] = React.useState("home");
  const [expandedProject, setExpandedProject] = React.useState("");
  const [selectedCase, setSelectedCase] = React.useState("");
  const [pageContent,setPageContent] = React.useState(defaultPageContent);
  const [cmsProjects, setCmsProjects] = React.useState(projects);
  const [cmsCaseStudies, setCmsCaseStudies] = React.useState(caseStudies);
  const [cmsExperience, setCmsExperience] = React.useState([
    {company:"NXTEP Digital Solutions",role:"Account Manager & Marketing Specialist",period:"2025 — PRESENT",description:"Managing client communication and coordinating the marketing process from brief and strategy to content planning and creative execution."},
    {company:"Enactus · {pc.education.institution}",role:"Head of Media",period:"2022 — 2024",description:"Led media activities and represented CIC in national competitions."},
    {company:"Student Activities",role:"GDG Media Supervisor · CIC SU Marketing Team Head",period:"CIC",description:"Collaborated with student teams on communication, media and marketing initiatives."}
  ]);
  const [sectionVisibility,setSectionVisibility] = React.useState({home:true,about:true,experience:true,work:true,clients:true,expertise:true,education:true,contact:true});
  const [cmsSkills, setCmsSkills] = React.useState([
    {category:"Account Management",name:"Client Communication"},{category:"Account Management",name:"Client Relationship Management"},
    {category:"Marketing Strategy",name:"Marketing Strategy"},{category:"Marketing Strategy",name:"Content Strategy & Planning"},
    {category:"Creative & Content",name:"Copywriting"},{category:"Creative & Content",name:"Creative Campaign Coordination"}
  ]);
  React.useEffect(() => {
    if (!supabase) return;
    Promise.all([
      supabase.from("site_content").select("content,content_key").in("content_key",["section_visibility","page_content"]),
      supabase.from("projects").select("*").eq("is_published", true).order("sort_order"),
      supabase.from("experience").select("*").eq("is_published", true).order("sort_order"),
      supabase.from("skills").select("*").eq("is_published", true).order("sort_order")
    ]).then(([siteContentResult, projectResult, experienceResult, skillResult]) => {
      const visibilityResult=siteContentResult.data?.find(row=>row.content_key==="section_visibility");
      const pageResult=siteContentResult.data?.find(row=>row.content_key==="page_content");
      if (visibilityResult?.content) setSectionVisibility(v=>({...v,...visibilityResult.content}));
      if (pageResult?.content) setPageContent(normalizePageContent(pageResult.content));
      if (projectResult.data?.length) { setCmsProjects(projectResult.data.map((item,index) => ({
        n: String(index + 1).padStart(2,"0"), name: item.client_name, type: item.industry || item.title,
        desc: item.summary || "", tags: item.role ? [item.role] : ["Marketing Strategy"],
        tone: ["red","wine","plum","dark"][index % 4], cover: item.cover_image, logo: item.page_config?.nav?.logo || "", coverColor: item.page_config?.coverColor || ""
      }))); setCmsCaseStudies(Object.fromEntries(projectResult.data.map(item => [String(item.client_name || item.title || "").toUpperCase(), {category:item.industry || "", overview:item.summary || "", challenge:item.challenge || "", strategy:item.strategy || "", execution:item.execution || "", role:item.role || "", deliverables:Array.isArray(item.deliverables)?item.deliverables:[], gallery:Array.isArray(item.gallery)?item.gallery:[], page_config:item.page_config && Object.keys(item.page_config).length ? item.page_config : defaultCasePage(item)}]))); }
      if (experienceResult.data?.length) setCmsExperience(experienceResult.data);
      if (skillResult.data?.length) setCmsSkills(skillResult.data);
    });
  }, []);
  React.useEffect(() => {
    const onScroll = () => {
      const ids = ["home","about","experience","work","clients","contact"];
      const current = ids.reverse().find(id => document.getElementById(id)?.getBoundingClientRect().top <= 150);
      if (current) setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const pc = pageContent;
  const allLinks = [["home","Home"],["about","About"],["experience","Experience"],["work","Selected Work"],["clients","Clients"],["contact","Contact"]];
  const links = allLinks.filter(([id])=>sectionVisibility[id]);
  const visible = id => sectionVisibility[id] !== false;
  return <main>
    <nav className="nav">
      <a className="wordmark" href="#home">SM<span>.</span></a>
      <div className="nav-links">{links.map(([id,label]) => <a className={active===id?"active":""} href={`#${id}`} key={id}>{label}</a>)}</div>
      <a className="nav-cta" href="#contact">LET'S TALK <ArrowUpRight size={14}/></a>
      <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
    </nav>
    {menu && <div className="mobile-menu">{links.map(([id,label])=><a onClick={()=>setMenu(false)} href={`#${id}`} key={id}>{label}</a>)}</div>}
    {selectedCase && <CaseStudyPage config={cmsCaseStudies[String(selectedCase).toUpperCase()]?.page_config || defaultCasePage({client_name:selectedCase})} onBack={()=>setSelectedCase("")}/> }
    {false && selectedCase==="AL FAROUK"&&<motion.div className="case-page alfarouk-case" initial={{opacity:0}} animate={{opacity:1}}><div className="alfarouk-nav"><button onClick={()=>setSelectedCase("")}>← BACK TO SELECTED WORK</button><span>ALFAROUK <b>ALPHA Z</b></span><span>CASE STUDY / 02</span></div><section className="alfarouk-hero"><div className="alfarouk-hero-copy"><span className="alfarouk-eyebrow">INDUSTRIAL REFRIGERATION · B2B MARKETING</span><h2>BUILT FOR<br/><em>THE COLD.</em><br/>READY FOR BUSINESS.</h2><p>Turning complex industrial cooling services into clear communication that helps businesses understand the solution behind every project.</p><div className="alfarouk-meta"><span>BRAND <b>ALFAROUK ALPHA Z</b></span><span>AGENCY <b>NXTEP DIGITAL SOLUTIONS</b></span><span>MY ROLE <b>ACCOUNT MANAGER & MARKETING SPECIALIST</b></span></div></div><div className="alfarouk-hero-art"><img src="https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/case-studies/alfarouk/post-004.jpg" alt="Alfarouk industrial refrigeration brand visual"/></div></section><section className="alfarouk-story"><div className="alfarouk-head"><span>01 / THE PROJECT</span><h3>Technical expertise,<br/><em>made clear.</em></h3></div><div className="alfarouk-copy"><div><h4>PROJECT OVERVIEW</h4><p>Marketing and content development for an industrial refrigeration company specialising in cold rooms and industrial cooling solutions.</p></div><div><h4>THE COMMUNICATION CHALLENGE</h4><p>Industrial services can be difficult to explain through social content. The communication needed to make the company’s solutions easier to understand while speaking to business owners and decision-makers.</p></div><div><h4>MARKETING APPROACH</h4><p>Translate technical services into clear, engaging content that highlights the practical value of each solution—from cold-room installation and sandwich panels to cooling units, loading docks and project delivery.</p></div><div><h4>MY ROLE & RESPONSIBILITIES</h4><p>Account management and client communication, marketing strategy development, content strategy and planning, creative concept development, content creation and copywriting, creative direction and execution coordination.</p></div></div></section><section className="alfarouk-gallery"><div className="alfarouk-head"><span>02 / CREATIVE EXECUTION</span><h3>Complex solutions.<br/><em>Clear stories.</em></h3></div><p className="alfarouk-gallery-intro">Selected social creatives translating industrial refrigeration services into accessible business-focused messages.</p><div className="alfarouk-grid">{[["post-000.png","PROJECT VISUALISATION","Helping clients picture the project before implementation."],["post-001.jpg","LOADING DOCK SOLUTIONS","Connecting loading efficiency with smoother daily operations."],["post-002.jpg","TEMPERATURE CONTROL","Explaining the importance of stable temperature environments."],["post-003.jpg","INDUSTRIAL COOLING","Showcasing complete industrial refrigeration solutions."],["post-004.jpg","BRAND POSITIONING","Building confidence through a clear, solution-led brand message."],["post-005.jpg","COLD ROOM INSTALLATION","Presenting installation services and project capability."],["post-006.jpg","COLD ROOM SYSTEMS","Highlighting cold-room solutions for business requirements."],["post-007.jpg","REFRIGERATION UNITS","Communicating the role of cooling units in a complete system."],["post-008.jpg","DOORS & ACCESSORIES","Showing supporting components and accessories for cold rooms."],["post-009.jpg","HANGARS & PROJECTS","Presenting industrial structures and project-scale solutions."]].map(([file,title,caption],i)=><article className="alfarouk-card" key={file}><div className="alfarouk-image"><img src={`https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/case-studies/alfarouk/${file}`} alt={`Alfarouk ${title} social media creative`} loading="lazy"/></div><div className="alfarouk-card-copy"><span>CREATIVE / {String(i+1).padStart(2,"0")}</span><h4>{title}</h4><p>{caption}</p></div></article>)}</div></section><section className="alfarouk-outro"><span>03 / MY CONTRIBUTION</span><h3>Making technical<br/><em>communication work.</em></h3><p>Account management · Client communication · Marketing strategy · Content strategy & planning · Creative concepts · Copywriting · Creative direction · Execution coordination.</p><button onClick={()=>setSelectedCase("")}>BACK TO ALL SELECTED WORK ↗</button></section></motion.div>}{false && selectedCase==="SOLVAR"&&<motion.div className="case-page solvar-case" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><div className="solvar-nav"><button onClick={()=>setSelectedCase("")}>← BACK TO SELECTED WORK</button><span>SOLVAR <b>AUTO CARE</b></span><span>CASE STUDY / 01</span></div><section className="solvar-hero"><div className="solvar-hero-copy"><span className="solvar-eyebrow">AUTOMOTIVE CARE · CREATIVE CAMPAIGN</span><h2>READY FOR<br/><em>EVERY</em> CHALLENGE.</h2><p>A Formula 1-inspired campaign direction that turns car care into a story of precision, protection and performance.</p><div className="solvar-hero-meta"><span>BRAND <b>SOLVAR</b></span><span>AGENCY <b>NXTEP DIGITAL SOLUTIONS</b></span><span>MY ROLE <b>ACCOUNT MANAGER & MARKETING SPECIALIST</b></span></div></div><div className="solvar-hero-art"><img src="https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/case-studies/solvar/post-000.png" alt="SOLVAR Formula 1 inspired campaign visual"/></div></section><section className="solvar-story"><div className="solvar-section-head"><span>01 / THE PROJECT</span><h3>More than a product.<br/><em>A pit crew for your car.</em></h3></div><div className="solvar-story-copy"><div><h4>THE OVERVIEW</h4><p>Creative campaigns and content development for SOLVAR’s automotive-care products. The goal was to showcase the range through ideas that feel energetic, memorable and connected to real driving conditions.</p></div><div><h4>THE CHALLENGE</h4><p>Present multiple car-care products without falling into repetitive catalogue-style posts. Each piece needed to make the product benefit easy to understand and give the audience a reason to care.</p></div><div><h4>THE CAMPAIGN IDEA</h4><p>Inspired by Formula 1, the direction focused on speed, precision and performance. The Pit Stop concept positioned SOLVAR as the team that protects your car from dust, rain and demanding road conditions—keeping it ready for every challenge.</p></div><div><h4>MY ROLE & RESPONSIBILITIES</h4><p>Developing creative campaign concepts, strategic content planning, defining creative direction, developing marketing content and coordinating campaign execution.</p></div></div></section><section className="solvar-posts"><div className="solvar-section-head"><span>02 / CREATIVE EXECUTION</span><h3>From campaign idea<br/>to <em>real content.</em></h3></div><p className="solvar-posts-intro">A selection of the social posts created for the campaign, showing how the visual direction and product messaging were carried across the range.</p><div className="solvar-post-grid">{[["post-000.png","MASTER BUNDLE","The F1-inspired campaign visual introducing the complete car-care team."],["post-001.png","PIT STOP CONCEPT","A dynamic creative translating the pit-stop idea into a car-care story."],["post-002.jpg","TIRE SHINE","Product benefit communication focused on shine and lasting care."],["post-003.jpg","HYDRO SHIELD PRO","Highlighting protection and a high-gloss finish."],["post-004.jpg","SNOW FOAM SHAMPOO WAX","Combining cleaning, foam and shine in one product story."],["post-005.jpg","CAMPAIGN VISUAL","A bold creative angle built around the campaign’s racing-inspired identity."]].map(([file,title,caption],i)=><article className="solvar-post-card" key={file}><div className="solvar-post-image"><img src={`https://amp-acc-b4ef3e623188-shady-portfolio-assets-1cc5f061.cdn.ample.computer/case-studies/solvar/${file}`} alt={`SOLVAR ${title} social media post`} loading="lazy"/></div><div className="solvar-post-caption"><span>POST / {String(i+1).padStart(2,"0")}</span><h4>{title}</h4><p>{caption}</p></div></article>)}</div></section><section className="solvar-outro"><span>03 / MY CONTRIBUTION</span><h3>Strategy with a<br/><em>creative point of view.</em></h3><p>Campaign concept development · Strategic content planning · Creative direction · Marketing copy · Creative execution coordination.</p><button onClick={()=>setSelectedCase("")}>BACK TO ALL SELECTED WORK ↗</button></section></motion.div>}
    {visible("home") && <section className="hero section-wrap hero-redesign" id="home">
      <div className="hero-top"><span className="eyebrow"><i/> {pc.hero.availability}</span><span className="hero-index">{pc.hero.index}</span></div>
      <div className="hero-redesign-main">
        <motion.div className="hero-redesign-copy" initial="hidden" animate="show" variants={{show:{transition:{staggerChildren:.12}}}}>
          <motion.p variants={reveal} className="hero-redesign-kicker">{pc.hero.kicker}</motion.p>
          <motion.h1 variants={reveal}>{pc.hero.firstName}<br/><em>{pc.hero.lastName}</em></motion.h1>
          <motion.p variants={reveal} className="hero-redesign-role">{pc.hero.role}</motion.p>
          <motion.p variants={reveal} className="hero-redesign-summary">{pc.hero.summary}</motion.p>
          <motion.div variants={reveal} className="hero-redesign-actions"><a className="hero-red-primary" href="#work">{pc.hero.primaryButton} <ArrowUpRight/></a><a className="hero-red-secondary" href="#about">{pc.hero.secondaryButton}</a></motion.div>
        </motion.div>
        <motion.div className="hero-red-visual" initial={{opacity:0,x:25}} animate={{opacity:1,x:0}} transition={{duration:.8,delay:.2}} aria-label="Shady Magdy visual identity">
          <div className="hero-red-diagonal"/><div className="hero-red-ghost">SM</div>{pc.hero.visualImage ? <img className="hero-personal-image" src={pc.hero.visualImage} alt="Shady Magdy"/> : <div className="hero-red-monogram">SM<span>.</span></div>}<div className="hero-red-caption"><span>STRATEGY / CREATIVE / EXECUTION</span><b>SHADY MAGDY</b></div>
        </motion.div>
      </div>
      <div className="hero-red-stats"><div><strong>{pc.hero.statOne}</strong><small>{pc.hero.statOneLabel}</small></div><div><strong>{pc.hero.statTwo}</strong><small>{pc.hero.statTwoLabel}</small></div><div><strong>{pc.hero.statThree}</strong><small>{pc.hero.statThreeLabel}</small></div></div>
      <div className="hero-foot"><span>ACCOUNT MANAGEMENT · MARKETING STRATEGY · CONTENT</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>}
    {visible("about") && <section className="about section-wrap" id="about">
      <div className="section-label"><span>{pc.about.eyebrow}</span><span>{pc.about.subheading}</span></div>
      <div className="about-grid">
        <motion.h2 initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}>{pc.about.heading}</motion.h2>
        <motion.div initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal} className="about-copy">
          <p className="lead">{pc.about.lead}</p>
          <p>{pc.about.body}</p>
          <div className="facts"><div><strong>{pc.about.factOne}</strong></div><div><strong>{pc.about.factTwo}</strong></div><div><strong>{pc.about.factThree}</strong></div></div>{pc.about.image && <img className="about-content-image" src={pc.about.image} alt="About Shady" loading="lazy"/>}
        </motion.div>
      </div>
    </section>}
    {visible("experience") && <section className="experience section-wrap" id="experience">
      <div className="section-label"><span>02 / EXPERIENCE</span><span>WHERE STRATEGY MEETS EXECUTION</span></div>
      {cmsExperience.map((item,index)=><motion.div className="experience-row" key={item.id || item.company} initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}><div className="exp-date">{item.period}</div><div className="exp-main"><h3>{item.company}</h3><p className="exp-role">{item.role}</p><p>{item.description}</p></div><div className="exp-type">{index===0?"PROFESSIONAL":index===1?"LEADERSHIP":"COMMUNITY"}<br/>EXPERIENCE</div></motion.div>)}
    </section>}
    {visible("work") && <section className="work section-wrap" id="work">
      <div className="section-label"><span>{pc.work.eyebrow}</span><span>{pc.work.subheading}</span></div>
      <div className="work-heading"><h2>{pc.work.heading}</h2><p>{pc.work.intro}</p></div>
      <div className="project-list">
        {cmsProjects.map((p) => {
          const detail = cmsCaseStudies[p.name] || caseStudies[p.name];
          const isOpen = expandedProject === p.name;
          return (
            <article className="project" key={p.n}>
              <div className={"project-visual " + p.tone} style={p.coverColor?{"--brand-color":p.coverColor}:undefined}>{p.cover && <img className="project-cover-image" src={p.cover} alt={p.name} loading="lazy" /> }
                <span className="visual-no">{p.n} / CASE</span>
                <div className="visual-orbit" />
                {p.logo ? <div className="project-logo-plate"><img className="project-brand-logo" src={p.logo} alt={p.name+" logo"} /></div> : <div className="visual-name">{p.name}<sup>®</sup></div>}
                <span className="visual-bottom">BRAND COMMUNICATION</span>
              </div>
              <div className="project-info">
                <div>
                  <span className="project-type">{p.type}</span>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <div className="chips">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
                </div>
                <button className="project-arrow" onClick={() => { setExpandedProject(""); setSelectedCase(p.name); }} aria-label="Toggle case study">
                  <ArrowUpRight />
                </button>
              </div>
              {detail && isOpen ? (
                <div className="case-detail">
                  <div className="case-intro">
                    <span>CASE STUDY / {detail.category}</span>
                    <p>{detail.overview}</p>
                  </div>
                  <div className="case-columns">
                    {[["THE CHALLENGE", detail.challenge], ["THE STRATEGY", detail.strategy], ["THE EXECUTION", detail.execution], ["MY ROLE", detail.role]].map(([title, body]) => (
                      <div key={title}><h4>{title}</h4><p>{body}</p></div>
                    ))}
                  </div>
                  <div className="case-deliverables">
                    <h4>SELECTED DELIVERABLES</h4>
                    {(detail.deliverables || []).map((item, index) => (
                      <span key={index}>{typeof item === "string" ? item : item.title || JSON.stringify(item)}</span>
                    ))}
                  </div>
                  {detail.gallery?.length ? (
                    <div className="case-gallery">
                      {detail.gallery.map((item, index) => (
                        <figure key={item.image || index}>
                          <img src={item.image || item.url} alt={item.title || p.name} loading="lazy" />
                          <figcaption>{item.title || ""}{item.caption && <small>{item.caption}</small>}</figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
      <p className="work-note">{pc.work.note}</p>
    </section>}
    {visible("clients") && <section className="clients section-wrap" id="clients"><div className="section-label"><span>{pc.clients.eyebrow}</span><span>{pc.clients.subheading}</span></div><div className="clients-heading"><h2>{pc.clients.heading}</h2><p>{pc.clients.intro}</p></div><div className="client-logo-grid">{(pc.clients.logos || []).map((item,index)=><div className="client-logo-card" key={item.image || index}><div className="client-logo-image">{item.image && <img src={item.image} alt={(item.name || "Client")+" logo"} loading="lazy" />}</div><span>{item.name}</span></div>)}</div><p className="client-logo-caption">{pc.clients.caption}</p></section>}
    {(pc.customSections || []).filter(s=>s.visible !== false).map((section,index)=><section className="custom-content-section section-wrap" key={section.id || index}><div className="section-label"><span>{section.eyebrow || "CUSTOM / "+String(index+1).padStart(2,"0")}</span></div><h2>{section.title}</h2>{section.body && <p>{section.body}</p>}{section.image && <img src={section.image} alt={section.title || "Portfolio visual"} loading="lazy"/>}</section>)}
    {visible("expertise") && <section className="expertise section-wrap">
      <div className="section-label"><span>05 / EXPERTISE</span><span>WHAT I BRING TO THE TABLE</span></div>
      <div className="expertise-grid"><h2>Clarity in<br/><em>every layer.</em></h2><div className="expertise-items">{[...new Set(cmsSkills.map(s=>s.category))].map((category,index)=><div key={category}><span>{String(index+1).padStart(2,"0")}</span><h3>{category}</h3><p>{cmsSkills.filter(s=>s.category===category).map(s=>s.name).join(" · ")}</p></div>)}</div></div>
    </section>}
    {visible("education") && <section className="education section-wrap"><div className="section-label"><span>{pc.education.eyebrow}</span><span>{pc.education.subheading}</span></div><div className="education-row"><h3>Canadian International College</h3><div><p>{pc.education.degree}</p><span>{pc.education.grade}</span></div></div></section>}
    {visible("contact") && <section className="contact section-wrap" id="contact"><div className="section-label"><span>{pc.contact.eyebrow}</span><span>{pc.contact.subheading}</span></div><p className="contact-kicker">{pc.contact.kicker}</p><h2>{pc.contact.heading}</h2><a className="contact-mail" href="mailto:{pc.contact.email}">{pc.contact.button} <ArrowUpRight/></a><div className="contact-bottom"><span>SHADY MAGDY · MARKETING & ACCOUNT MANAGEMENT</span><div><a href="{pc.contact.linkedin}" target="_blank" rel="noreferrer">LINKEDIN <MoveUpRight size={13}/></a><a href="{pc.contact.instagram}" target="_blank" rel="noreferrer">INSTAGRAM <MoveUpRight size={13}/></a></div></div></section>}
    <footer><span>© 2026 SHADY MAGDY</span><span>BUILT WITH INTENTION.</span><a href="#home">BACK TO TOP ↑</a></footer>
  </main>;
}
createRoot(document.getElementById("root")).render(<App/>);