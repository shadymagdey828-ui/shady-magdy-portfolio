import React from "react";
import {Plus,Trash2,Upload,Image as ImageIcon} from "lucide-react";
import {supabase} from "./lib/supabase";
import "./case-study-editor.css";
const clone=x=>JSON.parse(JSON.stringify(x));
function Field({label,value,onChange,area=false}){return <label className="cpe-field">{label}{area?<textarea rows={4} value={value||""} onChange={e=>onChange(e.target.value)}/>:<input value={value||""} onChange={e=>onChange(e.target.value)}/>}</label>}
function ImageField({label,value,onChange}){
 const [busy,setBusy]=React.useState(false),[error,setError]=React.useState("");
 async function upload(file){
  if(!file)return;
  if(!file.type.startsWith("image/")){setError("Choose an image file.");return;}
  if(file.size>10*1024*1024){setError("Maximum image size is 10 MB.");return;}
  if(!supabase){setError("Storage is not configured.");return;}
  setBusy(true);setError("");
  try{
   const ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"");
   const path=`case-pages/${Date.now()}-${Math.random().toString(36).slice(2,9)}.${ext}`;
   const {error:uploadError}=await supabase.storage.from("case-study-images").upload(path,file,{cacheControl:"31536000",upsert:false,contentType:file.type});
   if(uploadError)throw uploadError;
   const {data}=supabase.storage.from("case-study-images").getPublicUrl(path);
   onChange(data.publicUrl);
  }catch(e){setError(e.message||"Upload failed.");}
  finally{setBusy(false);}
 }
 return <div className="cpe-image-field"><label>{label}</label><div className="cpe-image-actions"><label className="cpe-upload-button"><Upload size={14}/>{busy?"Uploading…":"Choose image"}<input type="file" accept="image/*" disabled={busy} onChange={e=>{upload(e.target.files?.[0]);e.target.value="";}}/></label><span>or paste URL</span></div><input className="cpe-image-url" value={value||""} onChange={e=>onChange(e.target.value)} placeholder="Image URL"/>{value&&<div className="cpe-image-preview"><img src={value} alt="Selected image preview"/><button type="button" onClick={()=>onChange("")}>Remove image</button></div>}{error&&<small className="cpe-image-error">{error}</small>}</div>
}
function updateAt(obj,path,value){const next=clone(obj);let ref=next;for(let i=0;i<path.length-1;i++)ref=ref[path[i]];ref[path[path.length-1]]=value;return next}
export default function CaseStudyPageEditor({value,onChange}){
 const c=value||{}; const theme=c.theme||{}; const hero=c.hero||{}; const nav=c.nav||{}; const sections=c.sections||[]; const gallery=c.gallery||[]; const closing=c.closing||{};
 const set=(path,v)=>onChange(updateAt(c,path,v));
 const patch=(path,patchObj)=>{let target=path.reduce((a,k)=>a[k],c);let n={...target,...patchObj};set(path,n)};
 return <div className="cpe">
  <div className="cpe-heading"><div><span>CASE STUDY PAGE BUILDER</span><h2>Page appearance & content</h2><p>Edit the actual public case study page. Changes appear after saving and publishing.</p></div></div>
  <section className="cpe-panel"><h3>01 / Brand & colours</h3><div className="cpe-grid"><Field label="Brand name" value={nav.brand} onChange={v=>set(["nav","brand"],v)}/><Field label="Brand descriptor" value={nav.descriptor} onChange={v=>set(["nav","descriptor"],v)}/>{[["background","Background"],["text","Text"],["accent","Accent"],["muted","Secondary text"]].map(([k,l])=><label className="cpe-color" key={k}>{l}<span><input type="color" value={/^#[0-9a-f]{6}$/i.test(theme[k]||"")?theme[k]:"#101014"} onChange={e=>set(["theme",k],e.target.value)}/><input value={theme[k]||""} onChange={e=>set(["theme",k],e.target.value)}/></span></label>)}</div></section>
  <section className="cpe-panel"><h3>02 / Hero section</h3><div className="cpe-grid"><Field label="Eyebrow / category" value={hero.eyebrow} onChange={v=>set(["hero","eyebrow"],v)}/><Field label="Main title" value={hero.title} onChange={v=>set(["hero","title"],v)}/><Field label="Description" area value={hero.description} onChange={v=>set(["hero","description"],v)}/><ImageField label="Hero / cover image" value={hero.image} onChange={v=>set(["hero","image"],v)}/><Field label="Agency" value={hero.agency} onChange={v=>set(["hero","agency"],v)}/><Field label="My role" value={hero.role} onChange={v=>set(["hero","role"],v)}/></div>{hero.image&&<img className="cpe-preview" src={hero.image} alt="Hero preview"/>}</section>
  <section className="cpe-panel"><div className="cpe-panel-title"><h3>03 / Page sections</h3><button type="button" onClick={()=>set(["sections"],[...sections,{eyebrow:"NEW SECTION",title:"Section title",intro:"",blocks:[] }])}><Plus size={15}/> Add section</button></div>{sections.map((s,i)=><article className="cpe-item" key={i}><div className="cpe-item-head"><strong>Section {i+1}</strong><button type="button" className="cpe-delete" onClick={()=>set(["sections"],sections.filter((_,j)=>i!==j))}><Trash2 size={15}/> Remove section</button></div><div className="cpe-grid"><Field label="Section label" value={s.eyebrow} onChange={v=>patch(["sections",i],{eyebrow:v})}/><Field label="Section heading" value={s.title} onChange={v=>patch(["sections",i],{title:v})}/><Field label="Intro text" area value={s.intro} onChange={v=>patch(["sections",i],{intro:v})}/></div>{(s.blocks||[]).map((b,j)=><div className="cpe-block" key={j}><div className="cpe-item-head"><strong>Content block {j+1}</strong><button type="button" className="cpe-delete" onClick={()=>set(["sections",i,"blocks"],s.blocks.filter((_,k)=>k!==j))}>Remove</button></div><div className="cpe-grid"><Field label="Heading" value={b.heading} onChange={v=>patch(["sections",i,"blocks",j],{heading:v})}/><ImageField label="Content image" value={b.image} onChange={v=>patch(["sections",i,"blocks",j],{image:v})}/><Field label="Text" area value={b.body} onChange={v=>patch(["sections",i,"blocks",j],{body:v})}/></div>{b.image&&<img className="cpe-preview" src={b.image} alt="Block preview"/>}</div>)}<button type="button" className="cpe-add" onClick={()=>set(["sections",i,"blocks"],[...(s.blocks||[]),{heading:"New heading",body:"",image:""}])}><Plus size={14}/> Add content block</button></article>)}</section>
  <section className="cpe-panel"><div className="cpe-panel-title"><h3>04 / Creative gallery</h3><button type="button" onClick={()=>set(["gallery"],[...gallery,{image:"",title:"New creative",caption:""}])}><Plus size={15}/> Add image</button></div>{gallery.map((g,i)=><article className="cpe-gallery-item" key={i}><div className="cpe-item-head"><strong>Image {i+1}</strong><button type="button" className="cpe-delete" onClick={()=>set(["gallery"],gallery.filter((_,j)=>i!==j))}><Trash2 size={15}/> Remove</button></div><div className="cpe-grid"><ImageField label="Gallery image" value={g.image} onChange={v=>patch(["gallery",i],{image:v})}/><Field label="Image title" value={g.title} onChange={v=>patch(["gallery",i],{title:v})}/><Field label="Caption" area value={g.caption} onChange={v=>patch(["gallery",i],{caption:v})}/></div>{g.image&&<img className="cpe-preview" src={g.image} alt={g.title||"Gallery preview"}/>}</article>)}</section>
  <section className="cpe-panel"><h3>05 / Closing section</h3><div className="cpe-grid"><Field label="Eyebrow" value={closing.eyebrow} onChange={v=>set(["closing","eyebrow"],v)}/><Field label="Heading" value={closing.title} onChange={v=>set(["closing","title"],v)}/><Field label="Text" area value={closing.body} onChange={v=>set(["closing","body"],v)}/><Field label="Button text" value={closing.button} onChange={v=>set(["closing","button"],v)}/></div></section>
 </div>
}
