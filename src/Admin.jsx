import React from "react";
import { supabase } from "./lib/supabase";
import { LogOut, Plus, Save, Trash2, BriefcaseBusiness, Layers3, GraduationCap, Eye, EyeOff, PanelsTopLeft, ImagePlus, X } from "lucide-react";
import "./admin.css";
import { defaultPageContent, normalizePageContent } from "./defaultPageContent";
import { defaultCasePage } from "./casePageConfig";
import CaseStudyPageEditor from "./CaseStudyPageEditor";

const emptyProject = {slug:"",client_name:"",industry:"",title:"",summary:"",challenge:"",strategy:"",execution:"",role:"",deliverables:[],results:[],gallery:[],cover_image:"",page_config:null,featured:false,is_published:false,sort_order:0};
const emptyExperience = {company:"",role:"",period:"",description:"",sort_order:0,is_published:true};
const emptySkill = {category:"",name:"",sort_order:0,is_published:true};


function ContentEditor({value,onChange}) {
  const [uploading,setUploading]=React.useState(false);
  const [uploadError,setUploadError]=React.useState("");
  const data=normalizePageContent(value);
  const update=(section,key,next)=>onChange({...data,[section]:{...data[section],[key]:next}});
  const field=(section,key,wide=false)=>{
    const val=data[section]?.[key]??"";
    const imageField=/image|photo|logo/i.test(key);
    const long=typeof val==="string"&&(val.length>90||/summary|body|description|intro|heading|caption|overview|lead|note/i.test(key));
    return <label className={"content-leaf"+(wide?" content-field-wide":"")} key={section+"-"+key}>{key.replace(/([A-Z])/g," $1")}
      {imageField?<><label className="content-image-picker">{uploading?"Uploading…":"＋ Add / Change image"}<input type="file" accept="image/*" disabled={uploading} onChange={async e=>{const file=e.target.files?.[0];e.target.value="";if(!file)return;if(!file.type.startsWith("image/")||file.size>10*1024*1024){setUploadError("Choose an image up to 10 MB.");return;}setUploading(true);setUploadError("");try{const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"");const path="hero-content/"+Date.now()+"."+ext;const {error}=await supabase.storage.from("case-study-images").upload(path,file,{upsert:false,contentType:file.type});if(error)throw error;update(section,key,supabase.storage.from("case-study-images").getPublicUrl(path).data.publicUrl);}catch(err){setUploadError(err.message||"Upload failed.");}finally{setUploading(false);}}}/></label><input value={val} placeholder="Or paste image URL" onChange={e=>update(section,key,e.target.value)}/>{val&&<img className="content-image-preview" src={val} alt="Preview"/>}{uploadError&&<small>{uploadError}</small>}</>:long?<textarea rows={3} value={val} onChange={e=>update(section,key,e.target.value)}/>:<input value={String(val)} onChange={e=>update(section,key,e.target.value)}/>}
    </label>;
  };
  const groups=[
    ["hero","Hero / Home",["availability","index","kicker","firstName","lastName","role","summary","primaryButton","secondaryButton","statOne","statOneLabel","statTwo","statTwoLabel","statThree","statThreeLabel","visualImage"]],
    ["about","About",["eyebrow","subheading","heading","lead","body","factOne","factTwo","factThree","image"]],
    ["work","Selected Work intro",["eyebrow","subheading","heading","intro","note"]],
    ["clients","Clients & Brands",["eyebrow","subheading","heading","intro","caption"]],
    ["education","Education",["eyebrow","subheading","institution","degree","grade"]],
    ["contact","Contact",["eyebrow","subheading","kicker","heading","button","email","linkedin","instagram"]]
  ];
  return <div className="site-content-editor">{groups.map(([section,title,keys])=><fieldset className="content-object" key={section}><legend>{title}</legend><div className="content-object-grid">{keys.map(k=>field(section,k,["summary","lead","body","intro","note"].includes(k)))}</div></fieldset>)}
    <fieldset className="content-object"><legend>Client logos</legend>{(data.clients.logos||[]).map((logo,i)=><div className="content-array-item" key={i}><div className="content-node-head"><strong>Logo {i+1}</strong><button type="button" className="danger" onClick={()=>update("clients","logos",data.clients.logos.filter((_,j)=>j!==i))}>Remove</button></div><div className="content-object-grid"><label className="content-leaf">Brand name<input value={logo.name||""} onChange={e=>update("clients","logos",data.clients.logos.map((x,j)=>j===i?{...x,name:e.target.value}:x))}/></label><label className="content-leaf">Client logo image
          <label className="content-image-picker">＋ Upload client logo<input type="file" accept="image/*" disabled={uploading} onChange={async e=>{const file=e.target.files?.[0];e.target.value="";if(!file)return;if(!file.type.startsWith("image/")||file.size>10*1024*1024){setUploadError("Choose an image up to 10 MB.");return;}setUploading(true);setUploadError("");try{const ext=(file.name.split(".").pop()||"png").toLowerCase().replace(/[^a-z0-9]/g,"");const path="client-logos/"+Date.now()+"-"+i+"."+ext;const {error}=await supabase.storage.from("case-study-images").upload(path,file,{upsert:false,contentType:file.type});if(error)throw error;const url=supabase.storage.from("case-study-images").getPublicUrl(path).data.publicUrl;update("clients","logos",data.clients.logos.map((x,j)=>j===i?{...x,image:url}:x));}catch(err){setUploadError(err.message||"Upload failed.");}finally{setUploading(false);}}}/></label>
          <input value={logo.image||""} placeholder="Or paste image URL" onChange={e=>update("clients","logos",data.clients.logos.map((x,j)=>j===i?{...x,image:e.target.value}:x))}/>
          {logo.image&&<img className="content-image-preview" src={logo.image} alt={logo.name||"Client logo"} onError={e=>{e.currentTarget.style.display="none"}}/>}
          {uploadError&&<small className="content-error">{uploadError}</small>}
        </label></div></div>)}<button type="button" className="admin-btn" onClick={()=>update("clients","logos",[...(data.clients.logos||[]),{name:"",image:""}])}>＋ Add client logo</button></fieldset>
    <fieldset className="content-object"><legend>Custom sections</legend>{(data.customSections||[]).map((item,i)=><div className="content-array-item" key={item.id||i}>{["id","eyebrow","title","body","image"].map(k=><label className="content-leaf" key={k}>{k}<input value={item[k]||""} onChange={e=>onChange({...data,customSections:data.customSections.map((x,j)=>j===i?{...x,[k]:e.target.value}:x)})}/></label>)}<button type="button" className="danger" onClick={()=>onChange({...data,customSections:data.customSections.filter((_,j)=>j!==i)})}>Remove</button></div>)}<button type="button" className="admin-btn" onClick={()=>onChange({...data,customSections:[...(data.customSections||[]),{id:"custom-"+Date.now(),eyebrow:"",title:"",body:"",image:"",visible:true}]})}>＋ Add custom section</button></fieldset>
  </div>;
}

export default function Admin() {
  const [session,setSession] = React.useState(null);
  const [email,setEmail] = React.useState("");
  const [password,setPassword] = React.useState("");
  const [checking,setChecking] = React.useState(true);
  const [allowed,setAllowed] = React.useState(false);
  const [tab,setTab] = React.useState("projects");
  const [rows,setRows] = React.useState([]);
  const [editing,setEditing] = React.useState(null);
  const [busy,setBusy] = React.useState(false);
  const [notice,setNotice] = React.useState("");
  const [sectionVisibility,setSectionVisibility] = React.useState({home:true,about:true,experience:true,work:true,clients:true,expertise:true,education:true,contact:true});
  const [sectionsLoading,setSectionsLoading] = React.useState(false);
  const [pageContent,setPageContent] = React.useState(defaultPageContent);
  const [colorEditor,setColorEditor] = React.useState(null);

  const sectionLabels = [{id:"home",label:"Hero / Home",hint:"Opening section and main introduction"},{id:"about",label:"About",hint:"Personal introduction and key facts"},{id:"experience",label:"Experience",hint:"Work and leadership history"},{id:"work",label:"Selected Work",hint:"Projects and case studies"},{id:"clients",label:"Clients & Brands",hint:"Client logo wall"},{id:"expertise",label:"Expertise",hint:"Skills and areas of focus"},{id:"education",label:"Education",hint:"Academic background"},{id:"contact",label:"Contact",hint:"Contact call-to-action and links"}];
  const table = tab === "projects" || tab === "caseStudies" ? "projects" : tab === "experience" ? "experience" : "skills";
  const blank = tab === "projects" || tab === "caseStudies" ? {...emptyProject} : tab === "experience" ? emptyExperience : emptySkill;

  const verify = React.useCallback(async (s) => {
    if (!s?.user) { setAllowed(false); setChecking(false); return; }
    const {data,error} = await supabase.from("admin_users").select("user_id").eq("user_id",s.user.id).maybeSingle();
    setAllowed(!error && Boolean(data));
    setChecking(false);
  },[]);

  React.useEffect(() => {
    if (!supabase) { setChecking(false); return; }
    supabase.auth.getSession().then(({data})=>{setSession(data.session); return verify(data.session);});
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event,s)=>{setSession(s); verify(s);});
    return ()=>subscription.unsubscribe();
  },[verify]);

  const loadSections = React.useCallback(async () => { if (!allowed) return; setSectionsLoading(true); const {data,error}=await supabase.from("site_content").select("content").eq("content_key","section_visibility").maybeSingle(); if(error) setNotice(error.message); else if(data?.content) setSectionVisibility(v=>({...v,...data.content})); setSectionsLoading(false); },[allowed]);
  const loadPageContent = React.useCallback(async () => { if (!allowed) return; setBusy(true); const {data,error}=await supabase.from("site_content").select("content").eq("content_key","page_content").maybeSingle(); if(error) setNotice(error.message); const merged=normalizePageContent(data?.content); setPageContent(merged); setBusy(false); },[allowed]);
  const load = React.useCallback(async () => {
    if (!allowed || tab === "sections") return;
    setBusy(true);
    const {data,error} = await supabase.from(table).select("*").order("sort_order",{ascending:true});
    if (error) setNotice(error.message); else setRows(data || []);
    setBusy(false);
  },[allowed,table]);
  React.useEffect(()=>{if(tab==="sections") loadSections(); else if(tab==="content") loadPageContent(); else load();setEditing(null);},[load,loadSections,loadPageContent,tab]);
  async function toggleSection(id){ const next={...sectionVisibility,[id]:!sectionVisibility[id]}; setSectionVisibility(next); setBusy(true); const {error}=await supabase.from("site_content").upsert({content_key:"section_visibility",content:next,is_public:true,updated_at:new Date().toISOString()},{onConflict:"content_key"}); setNotice(error?error.message:"Section visibility saved."); if(error) setSectionVisibility(sectionVisibility); setBusy(false); }

  async function savePageContent(e) { e.preventDefault(); setBusy(true); setNotice(""); const {error}=await supabase.from("site_content").upsert({content_key:"page_content",content:pageContent,is_public:true,updated_at:new Date().toISOString()},{onConflict:"content_key"}); if(error) setNotice(error.message); else setNotice("Website content saved. Refresh the public portfolio to see changes."); setBusy(false); }
  async function signIn(e) {
    e.preventDefault(); setBusy(true); setNotice("");
    const {error} = await supabase.auth.signInWithPassword({email,password});
    if(error) setNotice(error.message);
    setBusy(false);
  }
  async function save(e) {
    e.preventDefault(); setBusy(true); setNotice("");
    const payload = {...editing};
    if (tab === "caseStudies" && !payload.page_config) payload.page_config = defaultCasePage(payload);
    if (tab === "caseStudies") { for (const key of ["deliverables","results","gallery"]) { const value=payload[key]; if (typeof value === "string") { try { payload[key]=JSON.parse(value); } catch { setNotice(`${key} must be valid JSON.`); setBusy(false); return; } } } }
    if (table !== "skills") payload.updated_at = new Date().toISOString();
    delete payload.id; delete payload.created_at;
    const q = editing.id ? supabase.from(table).update(payload).eq("id",editing.id) : supabase.from(table).insert(payload);
    const {error} = await q;
    if(error) setNotice(error.message); else {setNotice("Saved successfully.");setEditing(null);await load();}
    setBusy(false);
  }
  async function uploadCaseLogo(row,file) {
    if(!file) return;
    if(!file.type.startsWith("image/") || file.size>10*1024*1024){setNotice("Choose an image up to 10 MB.");return;}
    setBusy(true);setNotice("");
    try {
      const ext=(file.name.split(".").pop()||"png").toLowerCase().replace(/[^a-z0-9]/g,"");
      const path="case-brand-logos/"+Date.now()+"-"+Math.random().toString(36).slice(2,8)+"."+ext;
      const {error:uploadError}=await supabase.storage.from("case-study-images").upload(path,file,{upsert:false,contentType:file.type});
      if(uploadError) throw uploadError;
      const logoUrl=supabase.storage.from("case-study-images").getPublicUrl(path).data.publicUrl;
      const current=row.page_config && Object.keys(row.page_config).length ? row.page_config : defaultCasePage(row);
      const page_config={...current,nav:{...(current.nav||{}),logo:logoUrl}};
      const {error}=await supabase.from("projects").update({page_config,updated_at:new Date().toISOString()}).eq("id",row.id);
      if(error) throw error;
      setNotice("Brand logo uploaded and saved.");
      await load();
    } catch(err) { setNotice(err.message||"Logo upload failed."); }
    finally { setBusy(false); }
  }
  async function saveCaseColor(row,color) {
    setBusy(true);setNotice("");
    try {
      const current=row.page_config && Object.keys(row.page_config).length ? row.page_config : defaultCasePage(row);
      const page_config={...current,coverColor:color};
      const {error}=await supabase.from("projects").update({page_config,updated_at:new Date().toISOString()}).eq("id",row.id);
      if(error) throw error;
      setRows(items=>items.map(item=>item.id===row.id?{...item,page_config}:item));
      setColorEditor(null);
      setNotice("Brand cover colour saved.");
    } catch(err) { setNotice(err.message||"Colour could not be saved."); }
    finally { setBusy(false); }
  }
  async function remove(row) {
    if(!window.confirm("Delete this item permanently?")) return;
    const {error} = await supabase.from(table).delete().eq("id",row.id);
    setNotice(error ? error.message : "Item deleted.");
    if(!error) load();
  }
  async function logout(){await supabase.auth.signOut();setAllowed(false);setSession(null);}
  if (!supabase) return <div className="admin-screen"><div className="admin-login"><span className="admin-mark">SM<span>.</span></span><h1>Admin setup required</h1><p>Add the Supabase URL and publishable key to the site's environment variables, then redeploy.</p><a href={import.meta.env.BASE_URL}>← Back to portfolio</a></div></div>;
  if (checking) return <div className="admin-screen"><p>Checking access…</p></div>;
  if (!session || !allowed) return <div className="admin-screen"><form className="admin-login" onSubmit={signIn}><a className="admin-back" href={import.meta.env.BASE_URL}>← BACK TO PORTFOLIO</a><span className="admin-mark">SM<span>.</span></span><p className="admin-eyebrow">PRIVATE WORKSPACE</p><h1>Welcome back.</h1><p>Sign in with your authorised administrator account.</p><label>Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="username"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/></label>{notice && <p className="admin-notice">{notice}</p>}<button className="admin-primary" disabled={busy}>{busy?"Signing in…":"Sign in"}</button>{session && !allowed && <p className="admin-notice">This account is not authorised to access the dashboard.</p>}</form></div>;

  const tabs = [{id:"sections",label:"Sections",icon:PanelsTopLeft},{id:"content",label:"Website Content",icon:PanelsTopLeft},{id:"projects",label:"Projects",icon:Layers3},{id:"caseStudies",label:"Case Studies",icon:PanelsTopLeft},{id:"experience",label:"Experience",icon:BriefcaseBusiness},{id:"skills",label:"Skills",icon:GraduationCap}];
  const fields = tab==="projects"
    ? [["client_name","Client"],["title","Project title"],["slug","URL slug"],["industry","Industry"],["summary","Summary"],["cover_image","Cover image URL"],["sort_order","Order"]]
    : tab==="caseStudies" ? [["client_name","Client / Brand"],["title","Case study title"],["slug","URL slug"],["industry","Industry"],["summary","Short overview"],["cover_image","Fallback cover image URL"],["sort_order","Order"]]
    : tab==="experience" ? [["company","Company / organisation"],["role","Role"],["period","Period"],["description","Description"],["sort_order","Order"]]
    : [["category","Category"],["name","Skill"],["sort_order","Order"]];
  return <div className="admin-shell"><aside className="admin-sidebar"><a className="admin-mark" href={import.meta.env.BASE_URL}>SM<span>.</span></a><p className="admin-eyebrow">PORTFOLIO CMS</p><nav>{tabs.map(t=><button className={tab===t.id?"selected":""} key={t.id} onClick={()=>{setTab(t.id);setEditing(null);}}><t.icon size={17}/>{t.label}</button>)}</nav><a className="admin-public" href={import.meta.env.BASE_URL}>← View public site</a><button className="admin-logout" onClick={logout}><LogOut size={16}/> Sign out</button></aside><main className="admin-main"><header><div><p className="admin-eyebrow">CONTENT MANAGEMENT</p><h1>{tab==="sections"?"Section visibility":tab==="content"?"Website Content":tab==="caseStudies"?"Case Studies":tab[0].toUpperCase()+tab.slice(1)}</h1></div>{!["sections","content"].includes(tab)&&<button className="admin-primary" onClick={()=>setEditing({...blank})}><Plus size={16}/> Add new</button>}</header>{notice && <p className="admin-notice">{notice}</p>}{tab==="content"?<form className="admin-editor" onSubmit={savePageContent}><div className="admin-editor-head"><div><h2>Homepage hero headline</h2><p>These fields update the public website only.</p></div></div><div className="hero-content-editor"><p>Edit the public website content here: Hero, About, Selected Work intro, Clients & Brands, Education, Contact, and custom sections. Case Study pages are managed separately and are not affected. Projects, Experience and Skills keep their dedicated tabs.</p><ContentEditor value={pageContent} onChange={setPageContent}/></div><button className="admin-primary" disabled={busy}><Save size={16}/> Save website headline</button></form>:tab==="sections"?<div className="section-controls"><div className="section-controls-intro"><h2>Control what visitors can see</h2><p>Turn any section on or off. Changes are saved immediately and apply to the public portfolio.</p></div>{sectionsLoading?<p>Loading sections…</p>:sectionLabels.map(item=><article className="section-control-row" key={item.id}><div className="section-control-copy"><strong>{item.label}</strong><span>{item.hint}</span></div><button type="button" className={"visibility-toggle "+(sectionVisibility[item.id]?"is-on":"is-off")} onClick={()=>toggleSection(item.id)} disabled={busy} aria-pressed={Boolean(sectionVisibility[item.id])}>{sectionVisibility[item.id]?<><Eye size={16}/> SHOW <i/></>:<><EyeOff size={16}/> HIDDEN <i/></>}</button></article>)}</div>:editing ? <form className="admin-editor" onSubmit={save}><div className="admin-editor-head"><h2>{editing.id?"Edit item":"New item"}</h2><button type="button" onClick={()=>setEditing(null)}>Cancel</button></div><div className="admin-fields">{fields.map(([key,label])=><label className={["summary","challenge","strategy","execution","description"].includes(key)?"wide":""} key={key}>{label}{["summary","challenge","strategy","execution","description","deliverables","results","gallery"].includes(key)?<textarea rows={["gallery","deliverables","results"].includes(key)?6:4} value={editing[key]===undefined?"":typeof editing[key]==="string"?editing[key]:JSON.stringify(editing[key],null,2)} onChange={e=>setEditing({...editing,[key]:e.target.value})}/>:<input type={key==="sort_order"?"number":"text"} value={editing[key]??""} onChange={e=>setEditing({...editing,[key]:key==="sort_order"?Number(e.target.value):e.target.value})} required={["client_name","title","slug","company","role","category","name"].includes(key)}/>}</label>)}</div>{tab==="caseStudies"&&<CaseStudyPageEditor value={editing.page_config||defaultCasePage(editing)} onChange={value=>setEditing({...editing,page_config:value})}/>}<div className="admin-toggles">{(["projects","caseStudies"].includes(tab)?["featured","is_published"]:["is_published"]).map(k=><label key={k}><input type="checkbox" checked={Boolean(editing[k])} onChange={e=>setEditing({...editing,[k]:e.target.checked})}/>{k==="is_published"?"Published":"Featured"}</label>)}</div><button className="admin-primary" disabled={busy}><Save size={16}/> Save changes</button></form> : <div className="admin-list">{busy?<p>Loading…</p>:rows.length===0?<div className="admin-empty">No {tab==="caseStudies"?"case studies":tab} yet. Add your first item.</div>:rows.map(row=><article className="admin-row" key={row.id}><div><strong>{row.title||row.company||row.name||row.client_name}</strong><span>{row.client_name||row.role||row.category} {row.is_published===false?"· Draft":""}</span></div><div className="admin-row-actions">{tab==="caseStudies"&&<><label className="admin-icon-upload" title="Upload brand logo"><ImagePlus size={15}/><input type="file" accept="image/*" disabled={busy} onChange={e=>{const file=e.target.files?.[0];e.target.value="";uploadCaseLogo(row,file);}}/></label><button type="button" className="admin-color-upload" title="Preview and change brand cover colour" onClick={()=>setColorEditor(colorEditor?.id===row.id?null:{id:row.id,color:row.page_config?.coverColor||"#a90820"})}><span style={{background:row.page_config?.coverColor||"#a90820"}}/></button></>}<button onClick={()=>setEditing(tab==="caseStudies"?{...row,page_config:row.page_config&&Object.keys(row.page_config).length?row.page_config:defaultCasePage(row)}:{...row})}>Edit</button><button className="danger" onClick={()=>remove(row)}><Trash2 size={15}/></button></div>{tab==="caseStudies"&&colorEditor?.id===row.id&&<div className="case-color-editor"><div className="case-color-controls"><div><strong>Brand cover preview</strong><small>Choose a colour and see how it works with the uploaded logo.</small></div><label className="case-color-input">Cover colour <input type="color" value={colorEditor.color} onChange={e=>setColorEditor({...colorEditor,color:e.target.value})}/><code>{colorEditor.color.toUpperCase()}</code></label><button type="button" className="admin-primary" disabled={busy} onClick={()=>saveCaseColor(row,colorEditor.color)}><Save size={14}/> Apply colour</button></div><div className="case-color-preview" style={{"--preview-brand":colorEditor.color}}><span className="case-preview-index">0{rows.indexOf(row)+1} / CASE</span><div className="case-preview-orbit orbit-one"/><div className="case-preview-orbit orbit-two"/><div className="case-preview-logo">{row.page_config?.nav?.logo?<img src={row.page_config.nav.logo} alt={(row.client_name||"Brand")+" logo"}/>:<strong>{row.client_name||row.title}</strong>}</div><span className="case-preview-caption">BRAND COMMUNICATION</span></div></div>}</article>)}</div>}</main></div>;
}
